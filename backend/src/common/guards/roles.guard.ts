// src/common/guards/roles.guard.ts
// Guard que verifica si el usuario tiene el rol requerido (RBAC)

/**
 * @file Guard de control de acceso basado en roles (RBAC).
 *
 * Lee la metadata `roles` establecida por `@Roles()` y comprueba que el usuario
 * autenticado posea alguno de los roles exigidos.
 */

import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { ROLES_KEY } from '../decorators/roles.decorator';

/**
 * Guard que autoriza una petición según los roles requeridos.
 *
 * Si no se declaran roles con `@Roles()`, permite el acceso a cualquier usuario
 * autenticado. En caso contrario, exige que `request.user.role` esté entre los
 * roles permitidos.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  /**
   * @param reflector - Utilidad de NestJS para leer metadata de decoradores.
   */
  constructor(private reflector: Reflector) {}

  /**
   * Comprueba si el usuario actual cumple los roles requeridos.
   *
   * @param context - Contexto de ejecución de NestJS.
   * @returns `true` si no hay roles requeridos o si el usuario tiene uno de ellos.
   * @throws {ForbiddenException} Si no hay usuario autenticado o no posee el rol.
   */
  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // Si no hay roles requeridos, cualquier usuario autenticado puede acceder
    if (!requiredRoles || requiredRoles.length === 0) return true;

    const { user } = context.switchToHttp().getRequest();

    if (!user) {
      throw new ForbiddenException('No autenticado');
    }

    const hasRole = requiredRoles.includes(user.role);

    if (!hasRole) {
      throw new ForbiddenException(
        `Acceso denegado. Se requiere uno de los roles: ${requiredRoles.join(', ')}`,
      );
    }

    return true;
  }
}

