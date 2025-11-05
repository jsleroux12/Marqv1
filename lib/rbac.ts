import { Role } from "@prisma/client";

/**
 * Hiérarchie des rôles (du plus au moins privilégié)
 */
const roleHierarchy: Record<Role, number> = {
  OWNER: 4,
  ADMIN: 3,
  EDITOR: 2,
  VIEWER: 1,
};

/**
 * Vérifie si un rôle a les permissions nécessaires
 */
export function hasRole(userRole: Role, requiredRole: Role): boolean {
  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

/**
 * Permissions par action
 */
export const permissions = {
  // Pages
  "page:read": [Role.VIEWER, Role.EDITOR, Role.ADMIN, Role.OWNER],
  "page:create": [Role.EDITOR, Role.ADMIN, Role.OWNER],
  "page:update": [Role.EDITOR, Role.ADMIN, Role.OWNER],
  "page:delete": [Role.ADMIN, Role.OWNER],
  "page:publish": [Role.ADMIN, Role.OWNER],

  // Blocs
  "block:read": [Role.VIEWER, Role.EDITOR, Role.ADMIN, Role.OWNER],
  "block:create": [Role.EDITOR, Role.ADMIN, Role.OWNER],
  "block:update": [Role.EDITOR, Role.ADMIN, Role.OWNER],
  "block:delete": [Role.EDITOR, Role.ADMIN, Role.OWNER],

  // Media
  "media:read": [Role.VIEWER, Role.EDITOR, Role.ADMIN, Role.OWNER],
  "media:upload": [Role.EDITOR, Role.ADMIN, Role.OWNER],
  "media:delete": [Role.ADMIN, Role.OWNER],

  // Tenant
  "tenant:read": [Role.VIEWER, Role.EDITOR, Role.ADMIN, Role.OWNER],
  "tenant:update": [Role.ADMIN, Role.OWNER],
  "tenant:delete": [Role.OWNER],

  // Users
  "user:read": [Role.ADMIN, Role.OWNER],
  "user:invite": [Role.ADMIN, Role.OWNER],
  "user:update": [Role.ADMIN, Role.OWNER],
  "user:delete": [Role.OWNER],
} as const;

export type Permission = keyof typeof permissions;

/**
 * Vérifie si un rôle a une permission donnée
 */
export function hasPermission(userRole: Role, permission: Permission): boolean {
  return (permissions[permission] as readonly Role[]).includes(userRole);
}

/**
 * Vérifie si un utilisateur peut effectuer une action
 */
export function canPerform(userRole: Role | undefined, permission: Permission): boolean {
  if (!userRole) return false;
  return hasPermission(userRole, permission);
}

