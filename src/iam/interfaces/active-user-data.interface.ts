import { Role } from 'src/users/enums/role.enum';
import { PermissionType } from '../authorization/permission.type';

export interface ActiveUserData {
  // user ID
  sub: number;

  email: string;

  role: Role;

  // just for exemplification - it doesn't make sense to have both role and permissions in this interface
  permissions: PermissionType[];
}
