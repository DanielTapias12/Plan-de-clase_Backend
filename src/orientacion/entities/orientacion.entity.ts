import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  OneToMany 
} from 'typeorm';
import { Componente } from '../../componente/entities/componente.entity';

@Entity('orientaciones')
export class Orientacion {
  @PrimaryGeneratedColumn()
  id_orientacion: number;

  @Column({ unique: true })
  nombre: string;

  @Column()
  anio_publicacion: number;

  @Column()
  vigencia: string;

  @Column({ type: 'text' })
  descripcion: string;

  @OneToMany(() => Componente, (componente) => componente.orientacion)
  componentes: Componente[];
}
