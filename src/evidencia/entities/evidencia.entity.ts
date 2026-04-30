import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  ManyToOne, 
  JoinColumn 
} from 'typeorm';
import { Actividad } from '../../actividad/entities/actividad.entity';
import { Competencia } from '../../competencia/entities/competencia.entity';

@Entity('evidencias')
export class Evidencia {
  @PrimaryGeneratedColumn()
  id_evidencia: number;

  @Column()
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({ type: 'text' })
  criterios_evaluacion: string;

  @ManyToOne(() => Actividad, (actividad) => actividad.evidencias, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'id_actividad' })
  actividad: Actividad;

  @ManyToOne(() => Competencia, (competencia) => competencia.evidencias, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'id_competencia' })
  competencia: Competencia;
}
