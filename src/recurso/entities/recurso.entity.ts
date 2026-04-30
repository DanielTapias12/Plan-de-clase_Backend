import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  OneToMany,
  ManyToOne,
  JoinColumn
} from 'typeorm';
import { ActividadRecurso } from '../../actividad/entities/actividad-recurso.entity';
import { TipoRecurso } from '../../tipo-recurso/entities/tipo-recurso.entity';
import { User } from '../../user/entities/user.entity';

@Entity('recursos')
export class Recurso {
  @PrimaryGeneratedColumn()
  id_recurso: number;

  @Column()
  nombre: string;

  @ManyToOne(() => TipoRecurso, (tipo) => tipo.recursos)
  @JoinColumn({ name: 'id_tipo_recurso' })
  tipoRecurso: TipoRecurso;

  @OneToMany(() => ActividadRecurso, (ar) => ar.recurso)
  actividadRecursos: ActividadRecurso[];

  @ManyToOne(() => User, (user) => user.recursos)
  @JoinColumn({ name: 'id_usuario' })
  usuario: User;
}
