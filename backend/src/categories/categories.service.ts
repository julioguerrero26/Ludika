/**
 * @file Servicio de negocio del recurso "categories".
 *
 * Encapsula las consultas Prisma y las reglas de negocio de las categorías
 * culturales: unicidad de nombre, filtrado por estado de publicación y
 * visibilidad según el rol (categorías exclusivas de administrador).
 */

// src/categories/categories.service.ts

import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CulturalArea } from '@prisma/client';

/**
 * Servicio con la lógica de negocio de las categorías culturales.
 */
@Injectable()
export class CategoriesService {
  /**
   * @param prisma Cliente Prisma para el acceso a datos.
   */
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Crea una categoría nueva validando que el nombre no esté en uso.
   *
   * @param dto Datos de la categoría a crear.
   * @returns La categoría persistida.
   * @throws ConflictException Si ya existe una categoría con el mismo nombre.
   */
  async create(dto: CreateCategoryDto) {
    const existing = await this.prisma.category.findUnique({
      where: { name: dto.name },
    });
    if (existing) throw new ConflictException('Ya existe una categoría con ese nombre');

    return this.prisma.category.create({ data: dto });
  }

  /**
   * Lista categorías aplicando filtros de área, publicación y visibilidad.
   *
   * @param area Filtro opcional por área cultural.
   * @param onlyActive Si es `true`, sólo devuelve categorías activas.
   * @param isAdmin Si es `true`, incluye las categorías exclusivas de admin.
   * @returns Categorías ordenadas por nombre con conteo de contenido asociado.
   */
  async findAll(area?: CulturalArea, onlyActive = true, isAdmin = false) {
    return this.prisma.category.findMany({
      where: {
        ...(area && { area }),
        ...(onlyActive && { isActive: true }),
        ...(!isAdmin && { isAdminOnly: false }),
      },
      include: {
        _count: {
          select: { lessons: true, activities: true, quizzes: true },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  /**
   * Obtiene una categoría con sus lecciones, actividades y quizzes publicados.
   *
   * @param id Identificador de la categoría.
   * @returns La categoría con relaciones y conteos.
   * @throws NotFoundException Si la categoría no existe.
   */
  async findOne(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: {
        lessons: {
          where: { isPublished: true },
          select: { id: true, title: true, summary: true, difficulty: true, orderIndex: true },
          orderBy: { orderIndex: 'asc' },
        },
        activities: {
          where: { isPublished: true },
          select: { id: true, title: true, description: true, type: true, difficulty: true },
        },
        quizzes: {
          where: { isPublished: true },
          select: { id: true, title: true, description: true, difficulty: true, timeLimit: true },
        },
        _count: { select: { lessons: true, activities: true, quizzes: true } },
      },
    });

    if (!category) throw new NotFoundException('Categoría no encontrada');
    return category;
  }

  /**
   * Actualiza una categoría previa verificación de su existencia.
   *
   * @param id Identificador de la categoría.
   * @param dto Campos a modificar.
   * @returns La categoría actualizada.
   * @throws NotFoundException Si la categoría no existe.
   */
  async update(id: string, dto: UpdateCategoryDto) {
    await this.findOne(id);
    return this.prisma.category.update({ where: { id }, data: dto });
  }

  /**
   * Elimina una categoría previa verificación de su existencia.
   *
   * @param id Identificador de la categoría.
   * @returns Mensaje de confirmación.
   * @throws NotFoundException Si la categoría no existe.
   */
  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.category.delete({ where: { id } });
    return { message: 'Categoría eliminada' };
  }
}
