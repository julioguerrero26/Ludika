// src/prisma/prisma.service.ts

/**
 * @file Servicio de acceso a datos con Prisma.
 *
 * Extiende `PrismaClient` para integrarlo con el ciclo de vida de NestJS:
 * conecta a PostgreSQL al iniciar el módulo y se desconecta al destruirlo.
 */

import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

/**
 * Servicio que encapsula el cliente Prisma y gestiona la conexión a la base de datos.
 *
 * Implementa `OnModuleInit` y `OnModuleDestroy` para abrir y cerrar la conexión
 * automáticamente con el ciclo de vida de la aplicación.
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  /** Logger interno de NestJS para reportar el estado de la conexión. */
  private readonly logger = new Logger(PrismaService.name);

  /**
   * Hook de inicialización del módulo.
   *
   * Intenta conectar con PostgreSQL mediante `$connect`. Si falla, registra el
   * error y una advertencia con indicaciones sobre `DATABASE_URL`, sin relanzar
   * la excepción para no impedir el arranque de la aplicación.
   *
   * @returns {Promise<void>} Promesa que se resuelve al finalizar el intento de conexión.
   */
  async onModuleInit() {
    try {
      await this.$connect();
      this.logger.log('✅ Conexión con PostgreSQL establecida');
    } catch (err: any) {
      this.logger.error('⚠️ No se pudo conectar a PostgreSQL en onModuleInit: ' + (err?.message || err));
      this.logger.warn('Asegúrate de configurar DATABASE_URL en las variables de entorno de Vercel (ej. Neon/Supabase/Vercel Postgres)');
    }
  }

  /**
   * Hook de destrucción del módulo.
   *
   * Cierra la conexión con la base de datos mediante `$disconnect`. Cualquier
   * error se ignora de forma deliberada.
   *
   * @returns {Promise<void>} Promesa que se resuelve tras intentar la desconexión.
   */
  async onModuleDestroy() {
    try {
      await this.$disconnect();
    } catch {
      // ignore
    }
  }
}

