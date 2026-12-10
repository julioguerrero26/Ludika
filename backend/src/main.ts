// src/main.ts — Punto de entrada de la aplicación

/**
 * @file Punto de entrada del backend de Ludika.
 *
 * Crea la instancia de NestJS, registra el filtro global de excepciones,
 * configura el prefijo de API (`/api/v1`), CORS, la validación global de DTOs
 * y la documentación Swagger en `/api/docs`, y finalmente arranca el servidor
 * HTTP en el puerto configurado.
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';

/**
 * Inicializa y arranca la aplicación NestJS.
 *
 * Configura, en este orden: el filtro global de excepciones, el prefijo
 * global `api/v1`, CORS para el frontend, la `ValidationPipe` global con
 * `whitelist`, `forbidNonWhitelisted` y transformación implícita de tipos,
 * y el documento Swagger. Después escucha en `process.env.PORT` (o `3000`).
 *
 * @returns {Promise<void>} Promesa que se resuelve cuando el servidor está escuchando.
 * @throws Propaga cualquier error de inicialización de NestJS o de `app.listen`.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ── Filtro global de excepciones ──────────────────────
  app.useGlobalFilters(new AllExceptionsFilter());

  // ── Prefijo global de API ─────────────────────────────
  app.setGlobalPrefix('api/v1');

  // ── CORS ─────────────────────────────────────────────
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  // ── Validación global ─────────────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,       // elimina propiedades no declaradas en DTO
      forbidNonWhitelisted: true,
      transform: true,       // transforma tipos automáticamente
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ── Swagger (documentación API) ───────────────────────
  const config = new DocumentBuilder()
    .setTitle('Trivia App — API')
    .setDescription(
      'API REST para la plataforma educativa cultural con ludificación. ' +
      'Roles: alumno | maestro | administrador',
    )
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'JWT',
    )
    .addTag('auth', 'Autenticación y registro')
    .addTag('users', 'Gestión de usuarios')
    .addTag('categories', 'Categorías culturales')
    .addTag('lessons', 'Lecciones de contenido cultural')
    .addTag('activities', 'Actividades educativas')
    .addTag('quizzes', 'Cuestionarios')
    .addTag('questions', 'Preguntas de cuestionarios')
    .addTag('results', 'Resultados de actividades y quizzes')
    .addTag('progress', 'Progreso y gamificación')
    .addTag('badges', 'Insignias y recompensas')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`\n🚀 Trivia App Backend corriendo en: http://localhost:${port}`);
  console.log(`📚 Documentación Swagger: http://localhost:${port}/api/docs`);
  console.log(`🌍 Entorno: ${process.env.NODE_ENV ?? 'development'}\n`);
}

bootstrap();

