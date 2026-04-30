import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Componente } from './componente.entity';
import { Competencia } from '../../competencia/entities/competencia.entity';

@Entity('componente_competencias')
export class ComponenteCompetencia {
  @PrimaryColumn()
  id_componente: number;

  @PrimaryColumn()
  id_competencia: number;

  @ManyToOne(() => Componente, (componente) => componente.componenteCompetencias, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_componente' })
  componente: Componente;

  @ManyToOne(() => Competencia, (competencia) => competencia.componenteCompetencias, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_competencia' })
  competencia: Competencia;

  @Column({ default: true })
  estado: boolean;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @CreateDateColumn()
  fecha_asignacion: Date;
}
