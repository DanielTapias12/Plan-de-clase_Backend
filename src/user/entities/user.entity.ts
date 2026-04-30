import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  CreateDateColumn, 
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  JoinColumn
} from 'typeorm';
import { Profile } from '../../profile/entities/profile.entity';
import { Rol } from '../../auth/enums/rol.enum';
import { PlanDeClase } from '../../plan-de-clase/entities/plan-de-clase.entity';
import { Recurso } from '../../recurso/entities/recurso.entity';

@Entity('usuarios')
export class User {
  @PrimaryGeneratedColumn()
  id_usuario: number;

  @Column({ unique: true, nullable: false })
  email: string;

  @Column({ nullable: false, select: false })
  contrasena: string;

  @Column({ nullable: false })
  nombre: string;

  @Column({ nullable: true })
  institucion: string;

  @Column({ default: true })
  activo: boolean;

  @Column({ 
    type: 'enum', 
    enum: Rol, 
    default: Rol.DOCENTE 
  })
  rol: Rol;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => PlanDeClase, (plan) => plan.usuario)
  planes: PlanDeClase[];

  @OneToMany(() => Recurso, (recurso) => recurso.usuario)
  recursos: Recurso[];

  @OneToOne(() => Profile, (profile) => profile.user, { cascade: true })
  @JoinColumn({ name: 'id_perfil' })
  perfil: Profile;
}
