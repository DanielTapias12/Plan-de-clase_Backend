import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recurso } from './entities/recurso.entity';
import { CreateRecursoDto } from './dto/create-recurso.dto';
import { UpdateRecursoDto } from './dto/update-recurso.dto';
import { TipoRecurso } from '../tipo-recurso/entities/tipo-recurso.entity';
import { User } from '../user/entities/user.entity';
import { Rol } from '../auth/enums/rol.enum';

@Injectable()
export class RecursoService {
  constructor(
    @InjectRepository(Recurso)
    private readonly recursoRepository: Repository<Recurso>,

    @InjectRepository(TipoRecurso)
    private readonly tipoRecursoRepository: Repository<TipoRecurso>,
  ) {}

  async create(dto: CreateRecursoDto, user: User): Promise<Recurso> {
    const { tipoRecursoId, ...datosRecurso } = dto;
    
    const tipoRecurso = await this.tipoRecursoRepository.findOne({
      where: { id_tipo_recurso: tipoRecursoId }
    });
    
    if (!tipoRecurso) {
      throw new NotFoundException(`Tipo de recurso con ID ${tipoRecursoId} no encontrado`);
    }

    const nuevo = this.recursoRepository.create({
      ...datosRecurso,
      tipoRecurso,
      usuario: user,
    });
    return await this.recursoRepository.save(nuevo);
  }

  async findAll(): Promise<Recurso[]> {
    return await this.recursoRepository.find({
      relations: ['tipoRecurso']
    });
  }

  async findOne(id: number, user?: User): Promise<Recurso> {
    const recurso = await this.recursoRepository.findOne({ 
      where: { id_recurso: id },
      relations: ['tipoRecurso', 'usuario']
    });
    if (!recurso) throw new NotFoundException(`Recurso con ID ${id} no encontrado`);
    
    if (user && recurso.usuario && recurso.usuario.id_usuario !== user.id_usuario) {
      throw new ForbiddenException('No tienes permiso para gestionar este recurso');
    }

    return recurso;
  }

  async update(id: number, dto: UpdateRecursoDto, user: User): Promise<Recurso> {
    const recurso = await this.findOne(id, user);
    const { tipoRecursoId, ...datosActualizar } = dto;

    if (tipoRecursoId) {
      const tipoRecurso = await this.tipoRecursoRepository.findOne({
        where: { id_tipo_recurso: tipoRecursoId }
      });
      if (!tipoRecurso) {
        throw new NotFoundException(`Tipo de recurso con ID ${tipoRecursoId} no encontrado`);
      }
      recurso.tipoRecurso = tipoRecurso;
    }

    Object.assign(recurso, datosActualizar);
    return await this.recursoRepository.save(recurso);
  }

  async remove(id: number, user: User): Promise<void> {
    const recurso = await this.findOne(id, user);
    await this.recursoRepository.remove(recurso);
  }
}
