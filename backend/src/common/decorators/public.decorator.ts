// src/common/decorators/public.decorator.ts
// Marca un endpoint como público (no requiere JWT)

/**
 * @file Decorador `@Public()`.
 *
 * Define la metadata `isPublic` que consulta `JwtAuthGuard` para omitir la
 * validación del token JWT en rutas públicas (por ejemplo login y registro).
 */

import { SetMetadata } from '@nestjs/common';

/** Clave de metadata usada para marcar endpoints públicos. */
export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marca un controlador o handler como público, omitiendo la autenticación JWT.
 *
 * @returns Un decorador que establece la metadata `isPublic` a `true`.
 *
 * @example
 * ```ts
 * @Public()
 * @Post('login')
 * login() { ... }
 * ```
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

