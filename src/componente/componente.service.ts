import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Componente } from './entities/componente.entity';
import { CreateComponenteDto } from './dto/create-componente.dto';
import { UpdateComponenteDto } from './dto/update-componente.dto';
import { Orientacion } from '../orientacion/entities/orientacion.entity';
import { Competencia } from '../competencia/entities/competencia.entity';
import { In } from 'typeorm';
import { ComponenteCompetencia } from './entities/componente-competencia.entity';

@Injectable()
export class ComponenteService {
  constructor(
    @InjectRepository(Componente)
    private readonly componenteRepository: Repository<Componente>,
    
    @InjectRepository(Orientacion)
    private readonly orientacionRepository: Repository<Orientacion>,

    @InjectRepository(Competencia)
    private readonly competenciaRepository: Repository<Competencia>,
  ) {}

  async create(dto: CreateComponenteDto): Promise<Componente> {
    const { orientacionId, competenciasIds, ...datos } = dto;
    
    const orientacion = await this.orientacionRepository.findOne({ where: { id_orientacion: orientacionId } });
    if (!orientacion) throw new NotFoundException(`Orientación con ID ${orientacionId} no encontrada`);

    const existe = await this.componenteRepository.findOne({ where: { nombre: dto.nombre } });
    if (existe) throw new ConflictException(`El componente '${dto.nombre}' ya existe`);
    
    const nuevo = this.componenteRepository.create({
      ...datos,
      orientacion
    });

    if (competenciasIds && competenciasIds.length > 0) {
      const competencias = await this.competenciaRepository.find({
        where: { id_competencia: In(competenciasIds) }
      });
      nuevo.componenteCompetencias = competencias.map(c => {
        const cc = new ComponenteCompetencia();
        cc.competencia = c;
        return cc;
      });
    }

    return await this.componenteRepository.save(nuevo);
  }

  async findAll(): Promise<Componente[]> {
    return await this.componenteRepository.find({ relations: ['orientacion', 'componenteCompetencias', 'componenteCompetencias.competencia'] });
  }

  async findOne(id: number): Promise<Componente> {
    const componente = await this.componenteRepository.findOne({ 
      where: { id_componente: id },
      relations: ['orientacion', 'componenteCompetencias', 'componenteCompetencias.competencia'] 
    });
    if (!componente) throw new NotFoundException(`Componente con ID ${id} no encontrado`);
    return componente;
  }

  async update(id: number, dto: UpdateComponenteDto): Promise<Componente> {
    const componente = await this.findOne(id);
    const { orientacionId, competenciasIds, ...datos } = dto;
    
    if (orientacionId) {
      const orientacion = await this.orientacionRepository.findOne({ where: { id_orientacion: orientacionId } });
      if (!orientacion) throw new NotFoundException(`Orientación con ID ${orientacionId} no encontrada`);
      componente.orientacion = orientacion;
    }

    if (competenciasIds) {
      const competencias = await this.competenciaRepository.find({
        where: { id_competencia: In(competenciasIds) }
      });
      componente.componenteCompetencias = competencias.map(c => {
        const cc = new ComponenteCompetencia();
        cc.competencia = c;
        return cc;
      });
    }

    Object.assign(componente, datos);
    return await this.componenteRepository.save(componente);
  }

  async remove(id: number): Promise<void> {
    const componente = await this.findOne(id);
    await this.componenteRepository.remove(componente);
  }
}
