import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  ManyToOne, 
  JoinColumn, 
  ManyToMany, 
  JoinTable,
  OneToMany
} from 'typeorm';
import { PlanDeClase } from '../../plan-de-clase/entities/plan-de-clase.entity';
import { Recurso } from '../../recurso/entities/recurso.entity';
import { Evidencia } from '../../evidencia/entities/evidencia.entity';
import { ActividadRecurso } from './actividad-recurso.entity';

@Entity('actividades')
export class Actividad {
  @PrimaryGeneratedColumn()
  id_actividad: number;

  @Column()
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column()
  momento: string;

  @Column()
  duracion: string;

  @ManyToOne(() => PlanDeClase, (plan) => plan.actividades, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_plan' })
  planDeClase: PlanDeClase;

  @OneToMany(() => ActividadRecurso, (ar) => ar.actividad, { cascade: true })
  actividadRecursos: ActividadRecurso[];

  @OneToMany(() => Evidencia, (evidencia) => evidencia.actividad)
  evidencias: Evidencia[];
}
