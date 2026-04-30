import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Orientacion } from './entities/orientacion.entity';
import { CreateOrientacionDto } from './dto/create-orientacion.dto';
import { UpdateOrientacionDto } from './dto/update-orientacion.dto';

@Injectable()
export class OrientacionService {
  constructor(
    @InjectRepository(Orientacion)
    private readonly orientacionRepository: Repository<Orientacion>,
  ) {}

  async create(dto: CreateOrientacionDto): Promise<Orientacion> {
    const existe = await this.orientacionRepository.findOne({ where: { nombre: dto.nombre } });
    if (existe) throw new ConflictException(`La orientación '${dto.nombre}' ya existe`);
    
    const nueva = this.orientacionRepository.create(dto);
    return await this.orientacionRepository.save(nueva);
  }

  async findAll(): Promise<Orientacion[]> {
    return await this.orientacionRepository.find({ relations: ['componentes'] });
  }

  async findOne(id: number): Promise<Orientacion> {
    const orientacion = await this.orientacionRepository.findOne({ 
      where: { id_orientacion: id },
      relations: ['componentes']
    });
    if (!orientacion) throw new NotFoundException(`Orientación con ID ${id} no encontrada`);
    return orientacion;
  }

  async update(id: number, dto: UpdateOrientacionDto): Promise<Orientacion> {
    const orientacion = await this.findOne(id);
    Object.assign(orientacion, dto);
    return await this.orientacionRepository.save(orientacion);
  }

  async remove(id: number): Promise<void> {
    const orientacion = await this.findOne(id);
    await this.orientacionRepository.remove(orientacion);
  }
}
