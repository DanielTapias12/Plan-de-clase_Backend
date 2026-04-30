import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Competencia } from './entities/competencia.entity';
import { CreateCompetenciaDto } from './dto/create-competencia.dto';
import { UpdateCompetenciaDto } from './dto/update-competencia.dto';
import { Componente } from '../componente/entities/componente.entity';
import { ComponenteCompetencia } from '../componente/entities/componente-competencia.entity';

@Injectable()
export class CompetenciaService {
  constructor(
    @InjectRepository(Competencia)
    private readonly competenciaRepository: Repository<Competencia>,
    
    @InjectRepository(Componente)
    private readonly componenteRepository: Repository<Componente>,
  ) {}

  async create(dto: CreateCompetenciaDto): Promise<Competencia> {
    const { componentesIds, ...datos } = dto;
    
    const existe = await this.competenciaRepository.findOne({ where: { nombre: dto.nombre } });
    if (existe) throw new ConflictException(`La competencia '${dto.nombre}' ya existe`);
    
    const nueva = this.competenciaRepository.create(datos);

    if (componentesIds && componentesIds.length > 0) {
      const componentes = await this.componenteRepository.find({
        where: { id_componente: In(componentesIds) }
      });
      nueva.componenteCompetencias = componentes.map(c => {
        const cc = new ComponenteCompetencia();
        cc.componente = c;
        return cc;
      });
    }

    return await this.competenciaRepository.save(nueva);
  }

  async findAll(): Promise<Competencia[]> {
    return await this.competenciaRepository.find({ relations: ['componenteCompetencias', 'componenteCompetencias.componente'] });
  }

  async findOne(id: number): Promise<Competencia> {
    const competencia = await this.competenciaRepository.findOne({ 
      where: { id_competencia: id },
      relations: ['componenteCompetencias', 'componenteCompetencias.componente'] 
    });
    if (!competencia) throw new NotFoundException(`Competencia con ID ${id} no encontrada`);
    return competencia;
  }

  async update(id: number, dto: UpdateCompetenciaDto): Promise<Competencia> {
    const competencia = await this.findOne(id);
    const { componentesIds, ...datos } = dto;
    
    if (componentesIds) {
      const componentes = await this.componenteRepository.find({
        where: { id_componente: In(componentesIds) }
      });
      competencia.componenteCompetencias = componentes.map(c => {
        const cc = new ComponenteCompetencia();
        cc.componente = c;
        return cc;
      });
    }

    Object.assign(competencia, datos);
    return await this.competenciaRepository.save(competencia);
  }

  async remove(id: number): Promise<void> {
    const competencia = await this.findOne(id);
    await this.competenciaRepository.remove(competencia);
  }
}
