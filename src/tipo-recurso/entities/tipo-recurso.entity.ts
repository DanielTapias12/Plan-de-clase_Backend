import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  OneToMany 
} from 'typeorm';
import { Recurso } from '../../recurso/entities/recurso.entity';

@Entity('tipos_recursos')
export class TipoRecurso {
  @PrimaryGeneratedColumn()
  id_tipo_recurso: number;

  @Column({ unique: true })
  nombre: string;

  @OneToMany(() => Recurso, (recurso) => recurso.tipoRecurso)
  recursos: Recurso[];
}
