import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { PlanDeClase } from './plan-de-clase.entity';
import { Competencia } from '../../competencia/entities/competencia.entity';

@Entity('plan_competencias')
export class PlanCompetencia {
  @PrimaryColumn()
  id_plan: number;

  @PrimaryColumn()
  id_competencia: number;

  @ManyToOne(() => PlanDeClase, (plan) => plan.planCompetencias, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_plan' })
  planDeClase: PlanDeClase;

  @ManyToOne(() => Competencia, (competencia) => competencia.planCompetencias, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_competencia' })
  competencia: Competencia;

  @Column({ default: true })
  estado: boolean;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @CreateDateColumn()
  fecha_asignacion: Date;
}
