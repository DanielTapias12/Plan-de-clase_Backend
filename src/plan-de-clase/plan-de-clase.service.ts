import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { PlanDeClase } from './entities/plan-de-clase.entity';
import { CreatePlanDeClaseDto } from './dto/create-plan-de-clase.dto';
import { UpdatePlanDeClaseDto } from './dto/update-plan-de-clase.dto';
import { User } from '../user/entities/user.entity';
import { Rol } from '../auth/enums/rol.enum';
import { Metodologia } from '../metodologia/entities/metodologia.entity';
import { TipoDiscapacidad } from '../tipo-discapacidad/entities/tipo-discapacidad.entity';
import { Competencia } from '../competencia/entities/competencia.entity';
import { PlanDiscapacidad } from './entities/plan-discapacidad.entity';
import { PlanCompetencia } from './entities/plan-competencia.entity';

@Injectable()
export class PlanDeClaseService {
  constructor(
    @InjectRepository(PlanDeClase)
    private readonly planRepository: Repository<PlanDeClase>,

    @InjectRepository(Metodologia)
    private readonly metodologiaRepository: Repository<Metodologia>,

    @InjectRepository(TipoDiscapacidad)
    private readonly discapacidadRepository: Repository<TipoDiscapacidad>,

    @InjectRepository(Competencia)
    private readonly competenciaRepository: Repository<Competencia>,
  ) {}

  async create(dto: CreatePlanDeClaseDto, user: User): Promise<PlanDeClase> {
    const { metodologiaId, discapacidadesIds, competenciasIds, ...datosPlan } = dto;
    
    const nuevoPlan = this.planRepository.create({
      ...datosPlan,
      usuario: user,
    });

    if (metodologiaId) {
      const metodologia = await this.metodologiaRepository.findOne({
        where: { id_metodologia: metodologiaId }
      });
      if (metodologia) {
        nuevoPlan.metodologia = metodologia;
      }
    }

    if (discapacidadesIds && discapacidadesIds.length > 0) {
      const discapacidades = await this.discapacidadRepository.find({
        where: { id_tipo_discapacidad: In(discapacidadesIds) }
      });
      nuevoPlan.planDiscapacidades = discapacidades.map(d => {
        const pd = new PlanDiscapacidad();
        pd.tipoDiscapacidad = d;
        return pd;
      });
    }

    const competencias = await this.competenciaRepository.find({
      where: { id_competencia: In(competenciasIds) }
    });

    if (competencias.length === 0) {
      throw new NotFoundException(`Ninguna competencia encontrada con los IDs: ${competenciasIds.join(', ')}`);
    }

    nuevoPlan.planCompetencias = competencias.map(c => {
      const pc = new PlanCompetencia();
      pc.competencia = c;
      return pc;
    });

    return await this.planRepository.save(nuevoPlan);
  }

  async findAll(user: User): Promise<PlanDeClase[]> {
    const relations = [
      'usuario',
      'metodologia',
      'planDiscapacidades',
      'planDiscapacidades.tipoDiscapacidad',
      'planCompetencias',
      'planCompetencias.competencia',
      'planCompetencias.competencia.componenteCompetencias',
      'planCompetencias.competencia.componenteCompetencias.componente',
      'planCompetencias.competencia.componenteCompetencias.componente.orientacion',
      'actividades',
      'actividades.actividadRecursos',
      'actividades.actividadRecursos.recurso',
      'actividades.evidencias',
    ];
    if (user.rol === Rol.ADMIN) {
      return await this.planRepository.find({ relations });
    }
    return await this.planRepository.find({
      where: { usuario: { id_usuario: user.id_usuario } },
      relations,
    });
  }

  async findOne(id: number, user: User): Promise<PlanDeClase> {
    const plan = await this.planRepository.findOne({
      where: { id_plan: id },
      relations: [
        'usuario',
        'metodologia',
        'planDiscapacidades',
        'planDiscapacidades.tipoDiscapacidad',
        'planCompetencias',
        'planCompetencias.competencia',
        'planCompetencias.competencia.componenteCompetencias',
        'planCompetencias.competencia.componenteCompetencias.componente',
        'planCompetencias.competencia.componenteCompetencias.componente.orientacion',
        'actividades',
        'actividades.actividadRecursos',
        'actividades.actividadRecursos.recurso',
        'actividades.evidencias',
      ],
    });

    if (!plan) throw new NotFoundException(`Plan de clase con ID ${id} no encontrado`);

    if (user.rol !== Rol.ADMIN && plan.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('No tienes permiso para ver este plan');
    }

    return plan;
  }

  async update(id: number, dto: UpdatePlanDeClaseDto, user: User): Promise<PlanDeClase> {
    const plan = await this.findOne(id, user);

    if (plan.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('Solo el propietario puede modificar este plan');
    }

    const { metodologiaId, discapacidadesIds, competenciasIds, ...datosActualizar } = dto;

    if (metodologiaId) {
      const metodologia = await this.metodologiaRepository.findOne({
        where: { id_metodologia: metodologiaId }
      });
      if (metodologia) {
        plan.metodologia = metodologia;
      }
    }

    if (discapacidadesIds) {
      const discapacidades = await this.discapacidadRepository.find({
        where: { id_tipo_discapacidad: In(discapacidadesIds) }
      });
      plan.planDiscapacidades = discapacidades.map(d => {
        const pd = new PlanDiscapacidad();
        pd.tipoDiscapacidad = d;
        return pd;
      });
    }

    if (competenciasIds && competenciasIds.length > 0) {
      const competencias = await this.competenciaRepository.find({
        where: { id_competencia: In(competenciasIds) }
      });
      if (competencias.length === 0) throw new NotFoundException(`Ninguna competencia encontrada con los IDs: ${competenciasIds.join(', ')}`);
      plan.planCompetencias = competencias.map(c => {
        const pc = new PlanCompetencia();
        pc.competencia = c;
        return pc;
      });
    }

    Object.assign(plan, datosActualizar);
    return await this.planRepository.save(plan);
  }

  async remove(id: number, user: User): Promise<void> {
    const plan = await this.findOne(id, user);
    
    if (plan.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('Solo el propietario puede eliminar este plan');
    }

    await this.planRepository.remove(plan);
  }
}
