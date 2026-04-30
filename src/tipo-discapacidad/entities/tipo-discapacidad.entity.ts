import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  OneToMany 
} from 'typeorm';
import { PlanDiscapacidad } from '../../plan-de-clase/entities/plan-discapacidad.entity';

@Entity('tipos_discapacidad')
export class TipoDiscapacidad {
  @PrimaryGeneratedColumn()
  id_tipo_discapacidad: number;

  @Column({ unique: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @OneToMany(() => PlanDiscapacidad, (pd) => pd.tipoDiscapacidad)
  planDiscapacidades: PlanDiscapacidad[];
}
