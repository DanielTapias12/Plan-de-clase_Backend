import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  OneToMany 
} from 'typeorm';
import { PlanDeClase } from '../../plan-de-clase/entities/plan-de-clase.entity';

@Entity('metodologias')
export class Metodologia {
  @PrimaryGeneratedColumn()
  id_metodologia: number;

  @Column({ unique: true })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column()
  tipo_enfoque: string;

  @OneToMany(() => PlanDeClase, (plan) => plan.metodologia)
  planes: PlanDeClase[];
}
