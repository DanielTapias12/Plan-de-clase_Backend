import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Actividad } from './entities/actividad.entity';
import { CreateActividadDto } from './dto/create-actividad.dto';
import { UpdateActividadDto } from './dto/update-actividad.dto';
import { PlanDeClase } from '../plan-de-clase/entities/plan-de-clase.entity';
import { Recurso } from '../recurso/entities/recurso.entity';
import { ActividadRecurso } from './entities/actividad-recurso.entity';
import { User } from '../user/entities/user.entity';
import { Rol } from '../auth/enums/rol.enum';

@Injectable()
export class ActividadService {
  constructor(
    @InjectRepository(Actividad)
    private readonly actividadRepository: Repository<Actividad>,

    @InjectRepository(PlanDeClase)
    private readonly planRepository: Repository<PlanDeClase>,

    @InjectRepository(Recurso)
    private readonly recursoRepository: Repository<Recurso>,
  ) {}

  async create(dto: CreateActividadDto, user: User): Promise<Actividad> {
    const { planId, recursosIds, ...datos } = dto;
    
    const plan = await this.planRepository.findOne({ 
      where: { id_plan: planId },
      relations: ['usuario'] 
    });
    
    if (!plan) throw new NotFoundException(`Plan de clase con ID ${planId} no encontrado`);
    
    if (plan.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('No tienes permiso para agregar actividades a este plan');
    }

    const nueva = this.actividadRepository.create({
      ...datos,
      planDeClase: plan
    });

    if (recursosIds && recursosIds.length > 0) {
      const recursos = await this.recursoRepository.find({
        where: { id_recurso: In(recursosIds) }
      });
      nueva.actividadRecursos = recursos.map(r => {
        const ar = new ActividadRecurso();
        ar.recurso = r;
        return ar;
      });
    }

    return await this.actividadRepository.save(nueva);
  }

  async findAll(user: User): Promise<Actividad[]> {
    if (user.rol === Rol.ADMIN) {
      return await this.actividadRepository.find({ relations: ['planDeClase', 'actividadRecursos', 'actividadRecursos.recurso'] });
    }
    return await this.actividadRepository.find({
      where: { planDeClase: { usuario: { id_usuario: user.id_usuario } } },
      relations: ['planDeClase', 'actividadRecursos', 'actividadRecursos.recurso']
    });
  }

  async findOne(id: number, user: User): Promise<Actividad> {
    const actividad = await this.actividadRepository.findOne({ 
      where: { id_actividad: id },
      relations: ['planDeClase', 'planDeClase.usuario', 'actividadRecursos', 'actividadRecursos.recurso']
    });
    
    if (!actividad) throw new NotFoundException(`Actividad con ID ${id} no encontrada`);

    if (user.rol !== Rol.ADMIN && actividad.planDeClase.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('No tienes permiso para ver esta actividad');
    }

    return actividad;
  }

  async update(id: number, dto: UpdateActividadDto, user: User): Promise<Actividad> {
    const actividad = await this.findOne(id, user); 

    if (actividad.planDeClase.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('Solo el propietario del plan puede modificar esta actividad');
    }

    const { planId, recursosIds, ...datos } = dto;

    if (planId) {
      const plan = await this.planRepository.findOne({ where: { id_plan: planId } });
      if (!plan) throw new NotFoundException(`Plan de clase con ID ${planId} no encontrado`);
      actividad.planDeClase = plan;
    }

    if (recursosIds) {
      const recursos = await this.recursoRepository.find({
        where: { id_recurso: In(recursosIds) }
      });
      actividad.actividadRecursos = recursos.map(r => {
        const ar = new ActividadRecurso();
        ar.recurso = r;
        return ar;
      });
    }

    Object.assign(actividad, datos);
    return await this.actividadRepository.save(actividad);
  }

  async remove(id: number, user: User): Promise<void> {
    const actividad = await this.findOne(id, user);

    if (actividad.planDeClase.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('Solo el propietario del plan puede eliminar esta actividad');
    }

    await this.actividadRepository.remove(actividad);
  }
}
