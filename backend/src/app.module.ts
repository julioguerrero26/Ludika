// src/app.module.ts — Módulo raíz de la aplicación

/**
 * @file Módulo raíz de la aplicación.
 *
 * Agrupa la configuración global de entorno, el módulo de Prisma y todos los
 * módulos funcionales del dominio (auth, usuarios, categorías, lecciones,
 * actividades, quizzes, preguntas, resultados, progreso e insignias). Además
 * registra los guards globales de autenticación JWT y de roles (RBAC).
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CategoriesModule } from './categories/categories.module';
import { LessonsModule } from './lessons/lessons.module';
import { ActivitiesModule } from './activities/activities.module';
import { QuizzesModule } from './quizzes/quizzes.module';
import { QuestionsModule } from './questions/questions.module';
import { ResultsModule } from './results/results.module';
import { ProgressModule } from './progress/progress.module';
import { BadgesModule } from './badges/badges.module';
import { PrismaModule } from './prisma/prisma.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';

@Module({
  imports: [
    // Variables de entorno disponibles globalmente
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Prisma (base de datos)
    PrismaModule,

    // Módulos funcionales
    AuthModule,
    UsersModule,
    CategoriesModule,
    LessonsModule,
    ActivitiesModule,
    QuizzesModule,
    QuestionsModule,
    ResultsModule,
    ProgressModule,
    BadgesModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
/**
 * Módulo principal de la aplicación.
 *
 * - Importa `ConfigModule.forRoot` como global para exponer las variables de entorno.
 * - Importa `PrismaModule` (global) y los módulos funcionales.
 * - Registra `JwtAuthGuard` y `RolesGuard` como providers globales mediante
 *   `APP_GUARD`, aplicándose a todos los endpoints.
 */
export class AppModule {}

