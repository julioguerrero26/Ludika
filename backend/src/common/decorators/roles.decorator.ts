// src/common/decorators/roles.decorator.ts
// Decorador para especificar qué roles pueden acceder a un endpoint

/**
 * @file Decorador `@Roles()`.
 *
 * Define la metadata `roles` que consulta `RolesGuard` para aplicar control de
 * acceso basado en roles (RBAC) sobre controladores o handlers.
 */

import { SetMetadata } from '@nestjs/common';
import { Role } from '@prisma/client';

/** Clave de metadata usada para registrar los roles requeridos por un endpoint. */
export const ROLES_KEY = 'roles';

/**
 * Declara los roles que pueden acceder a un controlador o handler.
 *
 * @param roles - Uno o más roles permitidos (`Role` de Prisma).
 * @returns Un decorador que establece la metadata `roles`.
 *
 * @example
 * ```ts
 * @Roles(Role.administrador)
 * @Patch(':id')
 * update(...) { ... }
 * ```
 */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

