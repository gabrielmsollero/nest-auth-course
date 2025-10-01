// stores permissions across all resources

import { CoffeesPermission } from 'src/coffees/coffees.permission';

export const Permission = {
  ...CoffeesPermission,
};

export type PermissionType = CoffeesPermission; // | ...other permissions
