// src/common/decorators/current-user.decorator.ts
// Decorador para obtener el usuario actual del request

/**
 * @file Decorador `@CurrentUser()`.
 *
 * Permite inyectar en un handler el usuario autenticado adjuntado por Passport
 * a `request.user`, ya sea el objeto completo o una propiedad concreta.
 */

import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Decorador de parámetro que extrae el usuario autenticado del request.
 *
 * @param data - Nombre opcional de la propiedad del usuario a devolver
 *   (por ejemplo `'id'`). Si se omite, devuelve el objeto de usuario completo.
 * @param ctx - Contexto de ejecución de NestJS.
 * @returns El usuario completo o el valor de la propiedad solicitada.
 *
 * @example
 * ```ts
 * getProfile(@CurrentUser('id') userId: string) { ... }
 * getMe(@CurrentUser() user: any) { ... }
 * ```
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    return data ? user?.[data] : user;
  },
);

