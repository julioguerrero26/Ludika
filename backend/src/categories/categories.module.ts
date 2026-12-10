/**
 * @file Módulo NestJS del recurso "categories".
 *
 * Registra el controlador y el servicio de categorías culturales y exporta el
 * servicio para que otros módulos puedan reutilizarlo.
 */

// src/categories/categories.module.ts
import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';

/**
 * Módulo que agrupa la funcionalidad de categorías culturales.
 */
@Module({
  controllers: [CategoriesController],
  providers: [CategoriesService],
  exports: [CategoriesService],
})
export class CategoriesModule {}
