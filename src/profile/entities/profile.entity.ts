import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  OneToOne 
} from 'typeorm';
import { User } from '../../user/entities/user.entity';

@Entity('perfiles')
export class Profile {
  @PrimaryGeneratedColumn()
  id_perfil: number;

  @Column({ nullable: true })
  bio: string;

  @Column({ nullable: true })
  telefono: string;

  @Column({ nullable: true })
  avatar_url: string;

  @OneToOne(() => User, (user) => user.perfil)
  user: User;
}
