// src/common/guards/jwt-auth.guard.ts
// Guard global que valida el JWT en cada request (excepto rutas públicas)

/**
 * @file Guard global de autenticación JWT.
 *
 * Extiende `AuthGuard('jwt')` de Passport y respeta la metadata `@Public()`
 * para permitir el acceso sin token en rutas marcadas como públicas.
 */

import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';

/**
 * Guard de autenticación JWT aplicado globalmente.
 *
 * Si el handler o controlador está marcado con `@Public()`, permite el paso sin
 * validar el token; en caso contrario delega en la estrategia `jwt` de Passport.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  /**
   * @param reflector - Utilidad de NestJS para leer metadata de decoradores.
   */
  constructor(private reflector: Reflector) {
    super();
  }

  /**
   * Decide si la petición puede continuar.
   *
   * @param context - Contexto de ejecución de NestJS.
   * @returns `true` si la ruta es pública; en otro caso, el resultado de la
   *   validación JWT de Passport (booleano, promesa o observable).
   */
  canActivate(context: ExecutionContext) {
    // Si el endpoint tiene @Public(), saltar validación JWT
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;

    return super.canActivate(context);
  }

  /**
   * Valida el resultado de la estrategia JWT.
   *
   * @param err - Error producido durante la autenticación, si existe.
   * @param user - Usuario autenticado resuelto por la estrategia, si existe.
   * @returns El usuario autenticado.
   * @throws {UnauthorizedException} Si hay error o no se resolvió ningún usuario.
   */
  handleRequest(err: any, user: any) {
    if (err || !user) {
      throw err || new UnauthorizedException('Token inválido o expirado');
    }
    return user;
  }
}

