import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  CreateDateColumn, 
  UpdateDateColumn, 
  ManyToOne, 
  JoinColumn, 
  ManyToMany, 
  JoinTable,
  OneToMany
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Metodologia } from '../../metodologia/entities/metodologia.entity';
import { TipoDiscapacidad } from '../../tipo-discapacidad/entities/tipo-discapacidad.entity';
import { Competencia } from '../../competencia/entities/competencia.entity';
import { Actividad } from '../../actividad/entities/actividad.entity';
import { PlanDiscapacidad } from './plan-discapacidad.entity';
import { PlanCompetencia } from './plan-competencia.entity';

@Entity('planes_de_clase')
export class PlanDeClase {
  @PrimaryGeneratedColumn()
  id_plan: number;

  @Column({ type: 'text' })
  objetivo: string;

  @Column()
  duracion: string;

  @OneToMany(() => Actividad, (actividad) => actividad.planDeClase)
  actividades: Actividad[];

  @OneToMany(() => PlanDiscapacidad, (pd) => pd.planDeClase, { cascade: true })
  planDiscapacidades: PlanDiscapacidad[];

  @Column()
  grado: string;

  @Column()
  tema: string;

  @ManyToOne(() => User, (user) => user.planes)
  @JoinColumn({ name: 'id_usuario' })
  usuario: User;

  @ManyToOne(() => Metodologia, (metodologia) => metodologia.planes, { nullable: true })
  @JoinColumn({ name: 'id_metodologia' })
  metodologia: Metodologia;

  @OneToMany(() => PlanCompetencia, (pc) => pc.planDeClase, { cascade: true })
  planCompetencias: PlanCompetencia[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
