import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Evidencia } from './entities/evidencia.entity';
import { CreateEvidenciaDto } from './dto/create-evidencia.dto';
import { UpdateEvidenciaDto } from './dto/update-evidencia.dto';
import { Actividad } from '../actividad/entities/actividad.entity';
import { Competencia } from '../competencia/entities/competencia.entity';
import { User } from '../user/entities/user.entity';
import { Rol } from '../auth/enums/rol.enum';

@Injectable()
export class EvidenciaService {
  constructor(
    @InjectRepository(Evidencia)
    private readonly evidenciaRepository: Repository<Evidencia>,

    @InjectRepository(Actividad)
    private readonly actividadRepository: Repository<Actividad>,

    @InjectRepository(Competencia)
    private readonly competenciaRepository: Repository<Competencia>,
  ) {}

  async create(dto: CreateEvidenciaDto, user: User): Promise<Evidencia> {
    const { actividadId, competenciaId, ...datos } = dto;

    const actividad = await this.actividadRepository.findOne({
      where: { id_actividad: actividadId },
      relations: ['planDeClase', 'planDeClase.usuario'],
    });
    if (!actividad) throw new NotFoundException(`Actividad con ID ${actividadId} no encontrada`);

    // Solo el dueño del plan puede añadir evidencias
    if (actividad.planDeClase.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('No tienes permiso para añadir evidencias a esta actividad');
    }

    const nueva = this.evidenciaRepository.create({ ...datos, actividad });

    if (competenciaId) {
      const competencia = await this.competenciaRepository.findOne({ where: { id_competencia: competenciaId } });
      if (!competencia) throw new NotFoundException(`Competencia con ID ${competenciaId} no encontrada`);
      nueva.competencia = competencia;
    }

    return await this.evidenciaRepository.save(nueva);
  }

  async findAll(user: User): Promise<Evidencia[]> {
    if (user.rol === Rol.ADMIN) {
      return await this.evidenciaRepository.find({ 
        relations: ['actividad', 'competencia'] 
      });
    }
    return await this.evidenciaRepository.find({
      where: { actividad: { planDeClase: { usuario: { id_usuario: user.id_usuario } } } },
      relations: ['actividad', 'competencia'],
    });
  }

  async findOne(id: number, user: User): Promise<Evidencia> {
    const evidencia = await this.evidenciaRepository.findOne({
      where: { id_evidencia: id },
      relations: ['actividad', 'actividad.planDeClase', 'actividad.planDeClase.usuario', 'competencia'],
    });
    if (!evidencia) throw new NotFoundException(`Evidencia con ID ${id} no encontrada`);

    if (user.rol !== Rol.ADMIN && evidencia.actividad.planDeClase.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('No tienes permiso para ver esta evidencia');
    }
    return evidencia;
  }

  async update(id: number, dto: UpdateEvidenciaDto, user: User): Promise<Evidencia> {
    const evidencia = await this.findOne(id, user);

    if (evidencia.actividad.planDeClase.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('Solo el propietario del plan puede modificar esta evidencia');
    }
    const { actividadId, competenciaId, ...datos } = dto;

    if (actividadId) {
      const actividad = await this.actividadRepository.findOne({ where: { id_actividad: actividadId } });
      if (!actividad) throw new NotFoundException(`Actividad con ID ${actividadId} no encontrada`);
      evidencia.actividad = actividad;
    }

    if (competenciaId) {
      const competencia = await this.competenciaRepository.findOne({ where: { id_competencia: competenciaId } });
      if (!competencia) throw new NotFoundException(`Competencia con ID ${competenciaId} no encontrada`);
      evidencia.competencia = competencia;
    }

    Object.assign(evidencia, datos);
    return await this.evidenciaRepository.save(evidencia);
  }

  async remove(id: number, user: User): Promise<void> {
    const evidencia = await this.findOne(id, user);

    if (evidencia.actividad.planDeClase.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('Solo el propietario del plan puede eliminar esta evidencia');
    }

    await this.evidenciaRepository.remove(evidencia);
  }
}
