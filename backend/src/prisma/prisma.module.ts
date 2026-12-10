// src/prisma/prisma.module.ts

/**
 * @file Módulo global de Prisma.
 *
 * Declara y exporta `PrismaService` para que pueda inyectarse en cualquier
 * módulo sin necesidad de importarlo explícitamente.
 */

import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
/**
 * Módulo global que provee y exporta el cliente Prisma.
 *
 * Al estar decorado con `@Global()`, `PrismaService` queda disponible como
 * dependencia inyectable en toda la aplicación.
 */
export class PrismaModule {}

