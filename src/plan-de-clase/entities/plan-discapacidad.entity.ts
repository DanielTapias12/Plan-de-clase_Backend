import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { PlanDeClase } from './plan-de-clase.entity';
import { TipoDiscapacidad } from '../../tipo-discapacidad/entities/tipo-discapacidad.entity';

@Entity('plan_discapacidades')
export class PlanDiscapacidad {
  @PrimaryColumn()
  id_plan: number;

  @PrimaryColumn()
  id_tipo_discapacidad: number;

  @ManyToOne(() => PlanDeClase, (plan) => plan.planDiscapacidades, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_plan' })
  planDeClase: PlanDeClase;

  @ManyToOne(() => TipoDiscapacidad, (tipo) => tipo.planDiscapacidades, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_tipo_discapacidad' })
  tipoDiscapacidad: TipoDiscapacidad;

  @Column({ default: true })
  estado: boolean;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @CreateDateColumn()
  fecha_asignacion: Date;
}
