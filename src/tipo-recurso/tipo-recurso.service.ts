import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TipoRecurso } from './entities/tipo-recurso.entity';

@Injectable()
export class TipoRecursoService {
  constructor(
    @InjectRepository(TipoRecurso)
    private readonly recursoRepository: Repository<TipoRecurso>,
  ) {}

  async create(nombre: string): Promise<TipoRecurso> {
    const existe = await this.recursoRepository.findOne({ where: { nombre } });
    if (existe) throw new ConflictException(`El recurso '${nombre}' ya existe`);
    
    const nuevo = this.recursoRepository.create({ nombre });
    return await this.recursoRepository.save(nuevo);
  }

  async findAll(): Promise<TipoRecurso[]> {
    return await this.recursoRepository.find();
  }

  async findOne(id: number): Promise<TipoRecurso> {
    const recurso = await this.recursoRepository.findOne({ where: { id_tipo_recurso: id } });
    if (!recurso) throw new NotFoundException(`Recurso con ID ${id} no encontrado`);
    return recurso;
  }

  async update(id: number, nombre: string): Promise<TipoRecurso> {
    const recurso = await this.findOne(id);
    recurso.nombre = nombre;
    return await this.recursoRepository.save(recurso);
  }

  async remove(id: number): Promise<void> {
    const recurso = await this.findOne(id);
    await this.recursoRepository.remove(recurso);
  }
}
