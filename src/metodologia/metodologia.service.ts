import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Metodologia } from './entities/metodologia.entity';

@Injectable()
export class MetodologiaService {
  constructor(
    @InjectRepository(Metodologia)
    private readonly metodologiaRepository: Repository<Metodologia>,
  ) {}

  async create(dto: { nombre: string; descripcion: string; tipo_enfoque: string }): Promise<Metodologia> {
    const existe = await this.metodologiaRepository.findOne({ where: { nombre: dto.nombre } });
    if (existe) throw new ConflictException(`La metodología '${dto.nombre}' ya existe`);
    
    const nueva = this.metodologiaRepository.create(dto);
    return await this.metodologiaRepository.save(nueva);
  }

  async findAll(): Promise<Metodologia[]> {
    return await this.metodologiaRepository.find();
  }

  async findOne(id: number): Promise<Metodologia> {
    const metodologia = await this.metodologiaRepository.findOne({ where: { id_metodologia: id } });
    if (!metodologia) throw new NotFoundException(`Metodología con ID ${id} no encontrada`);
    return metodologia;
  }

  async update(id: number, dto: Partial<{ nombre: string; descripcion: string; tipo_enfoque: string }>): Promise<Metodologia> {
    const metodologia = await this.findOne(id);
    Object.assign(metodologia, dto);
    return await this.metodologiaRepository.save(metodologia);
  }

  async remove(id: number): Promise<void> {
    const metodologia = await this.findOne(id);
    await this.metodologiaRepository.remove(metodologia);
  }
}
