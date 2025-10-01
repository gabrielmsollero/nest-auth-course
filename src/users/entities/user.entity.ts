import {
  Permission,
  PermissionType,
} from 'src/iam/authorization/permission.type';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from '../enums/role.enum';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ enum: Role, default: Role.Regular })
  role: Role;

  // doesn't make sense to have both role and permissions columns - just for examplification
  // also, ideally there'd be a many to many relationship between User and a separate Permission entity
  @Column({ enum: Permission, default: [], type: 'json' })
  permissions: PermissionType[];
}
