import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  ManyToMany, 
  OneToMany 
} from 'typeorm';
import { ComponenteCompetencia } from '../../componente/entities/componente-competencia.entity';
import { PlanCompetencia } from '../../plan-de-clase/entities/plan-competencia.entity';
import { Evidencia } from '../../evidencia/entities/evidencia.entity';

@Entity('competencias')
export class Competencia {
  @PrimaryGeneratedColumn()
  id_competencia: number;

  @Column({ unique: true })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({ type: 'text' })
  habilidades_especificas: string;

  @OneToMany(() => ComponenteCompetencia, (cc) => cc.competencia, { cascade: true })
  componenteCompetencias: ComponenteCompetencia[];

  @OneToMany(() => PlanCompetencia, (pc) => pc.competencia, { cascade: true })
  planCompetencias: PlanCompetencia[];

  @OneToMany(() => Evidencia, (evidencia) => evidencia.competencia)
  evidencias: Evidencia[];
}
