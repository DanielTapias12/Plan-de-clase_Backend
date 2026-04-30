import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Actividad } from './actividad.entity';
import { Recurso } from '../../recurso/entities/recurso.entity';

@Entity('actividad_recursos')
export class ActividadRecurso {
  @PrimaryColumn()
  id_actividad: number;

  @PrimaryColumn()
  id_recurso: number;

  @ManyToOne(() => Actividad, (actividad) => actividad.actividadRecursos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_actividad' })
  actividad: Actividad;

  @ManyToOne(() => Recurso, (recurso) => recurso.actividadRecursos, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_recurso' })
  recurso: Recurso;

  @Column({ default: true })
  estado: boolean;

  @Column({ type: 'text', nullable: true })
  observaciones: string;

  @CreateDateColumn()
  fecha_asignacion: Date;
}
