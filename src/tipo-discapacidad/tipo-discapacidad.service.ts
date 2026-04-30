import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TipoDiscapacidad } from './entities/tipo-discapacidad.entity';

@Injectable()
export class TipoDiscapacidadService {
  constructor(
    @InjectRepository(TipoDiscapacidad)
    private readonly discapacidadRepository: Repository<TipoDiscapacidad>,
  ) {}

  async create(dto: { nombre: string; descripcion?: string }): Promise<TipoDiscapacidad> {
    const existe = await this.discapacidadRepository.findOne({ where: { nombre: dto.nombre } });
    if (existe) throw new ConflictException(`El tipo de discapacidad '${dto.nombre}' ya existe`);
    
    const nueva = this.discapacidadRepository.create(dto);
    return await this.discapacidadRepository.save(nueva);
  }

  async findAll(): Promise<TipoDiscapacidad[]> {
    return await this.discapacidadRepository.find();
  }

  async findOne(id: number): Promise<TipoDiscapacidad> {
    const discapacidad = await this.discapacidadRepository.findOne({ where: { id_tipo_discapacidad: id } });
    if (!discapacidad) throw new NotFoundException(`Discapacidad con ID ${id} no encontrada`);
    return discapacidad;
  }

  async update(id: number, dto: Partial<{ nombre: string; descripcion: string }>): Promise<TipoDiscapacidad> {
    const discapacidad = await this.findOne(id);
    Object.assign(discapacidad, dto);
    return await this.discapacidadRepository.save(discapacidad);
  }

  async remove(id: number): Promise<void> {
    const discapacidad = await this.findOne(id);
    await this.discapacidadRepository.remove(discapacidad);
  }
}
