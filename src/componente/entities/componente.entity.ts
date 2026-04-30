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
import { Orientacion } from '../../orientacion/entities/orientacion.entity';
import { ComponenteCompetencia } from './componente-competencia.entity';

@Entity('componentes')
export class Componente {
  @PrimaryGeneratedColumn()
  id_componente: number;

  @Column({ unique: true })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @ManyToOne(() => Orientacion, (orientacion) => orientacion.componentes, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_orientacion' })
  orientacion: Orientacion;

  @OneToMany(() => ComponenteCompetencia, (cc) => cc.componente, { cascade: true })
  componenteCompetencias: ComponenteCompetencia[];
}
