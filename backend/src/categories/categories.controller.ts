/**
 * @file Controlador REST del recurso "categories".
 *
 * Expone los endpoints HTTP para la gestión de categorías culturales
 * (áreas temáticas como historia, gastronomía, etc.). Las operaciones de
 * escritura están restringidas al rol `administrador`, mientras que la
 * consulta es pública. La ruta base es `/categories`.
 */

// src/categories/categories.controller.ts

import {
  Body, Controller, Delete, Get, Headers, Param, Patch, Post, Query, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CulturalArea, Role } from '@prisma/client';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

/**
 * Controlador encargado de la gestión de categorías culturales.
 *
 * Aplica el `RolesGuard` a nivel de clase para validar los roles declarados
 * con `@Roles` en cada endpoint. Los endpoints públicos se marcan con
 * `@Public` y no requieren token JWT.
 */
@ApiTags('categories')
@ApiBearerAuth('JWT')
@UseGuards(RolesGuard)
@Controller('categories')
export class CategoriesController {
  /**
   * @param categoriesService Servicio de negocio para la persistencia y
   * consulta de categorías.
   */
  constructor(private readonly categoriesService: CategoriesService) {}

  /**
   * Crea una nueva categoría cultural.
   *
   * `POST /categories` — Requiere rol `administrador`.
   *
   * @param dto Datos validados de la categoría a crear.
   * @returns La categoría recién creada.
   * @throws ConflictException Si ya existe una categoría con el mismo nombre.
   */
  @Post()
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Crear categoría cultural (solo admin)' })
  create(@Body() dto: CreateCategoryDto) {
    return this.categoriesService.create(dto);
  }

  /**
   * Lista las categorías culturales.
   *
   * `GET /categories` — Público. Si la petición incluye un token JWT de
   * administrador, se incluyen también las categorías exclusivas de
   * administración y archivadas; en caso contrario sólo se devuelven las
   * activas y visibles para el público.
   *
   * @param area Filtro opcional por área cultural.
   * @param authHeader Cabecera `Authorization` usada para detectar al admin.
   * @returns Listado de categorías con conteo de lecciones, actividades y quizzes.
   */
  @Public()
  @Get()
  @ApiOperation({ summary: 'Listar todas las categorías culturales (público)' })
  @ApiQuery({ name: 'area', enum: CulturalArea, required: false })
  findAll(@Query('area') area?: CulturalArea, @Headers('authorization') authHeader?: string) {
    let isAdmin = false;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      try {
        const token = authHeader.split(' ')[1];
        const payload: any = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
        if (payload?.role === 'administrador') isAdmin = true;
      } catch {}
    }
    // Administrators need archived categories for the content management screen.
    return this.categoriesService.findAll(area, !isAdmin, isAdmin);
  }

  /**
   * Obtiene el detalle de una categoría con sus lecciones y quizzes publicados.
   *
   * `GET /categories/:id` — Público.
   *
   * @param id Identificador de la categoría.
   * @returns La categoría con sus relaciones y conteos.
   * @throws NotFoundException Si la categoría no existe.
   */
  @Public()
  @Get(':id')
  @ApiOperation({ summary: 'Ver categoría con sus lecciones y quizzes (público)' })
  findOne(@Param('id') id: string) {
    return this.categoriesService.findOne(id);
  }

  /**
   * Actualiza una categoría existente.
   *
   * `PATCH /categories/:id` — Requiere rol `administrador`.
   *
   * @param id Identificador de la categoría.
   * @param dto Campos a modificar (todos opcionales).
   * @returns La categoría actualizada.
   * @throws NotFoundException Si la categoría no existe.
   */
  @Patch(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Actualizar categoría (solo admin)' })
  update(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    return this.categoriesService.update(id, dto);
  }

  /**
   * Elimina una categoría.
   *
   * `DELETE /categories/:id` — Requiere rol `administrador`.
   *
   * @param id Identificador de la categoría.
   * @returns Mensaje de confirmación de borrado.
   * @throws NotFoundException Si la categoría no existe.
   */
  @Delete(':id')
  @Roles(Role.administrador)
  @ApiOperation({ summary: 'Eliminar categoría (solo admin)' })
  remove(@Param('id') id: string) {
    return this.categoriesService.remove(id);
  }
}
