// src/common/filters/http-exception.filter.ts
// Filtro global de errores — devuelve respuestas consistentes y sin info sensible

/**
 * @file Filtro global de excepciones HTTP.
 *
 * Captura cualquier excepción no controlada y la transforma en una respuesta
 * JSON uniforme (`statusCode`, `message`, `timestamp`, `path`), evitando
 * exponer detalles internos al cliente.
 */

import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

/**
 * Filtro global que normaliza todas las respuestas de error de la API.
 *
 * Para `HttpException` usa su código de estado y mensaje; para cualquier otro
 * error responde `500` con un mensaje genérico y registra el stack en el log.
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  /** Logger interno de NestJS para errores no manejados. */
  private readonly logger = new Logger(AllExceptionsFilter.name);

  /**
   * Procesa una excepción y escribe la respuesta HTTP normalizada.
   *
   * @param exception - Excepción capturada (puede ser `HttpException` o cualquier `Error`).
   * @param host - Contexto de la petición, usado para obtener request y response.
   * @returns `void`; la respuesta se envía directamente con `response.json`.
   */
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Error interno del servidor';
    let errors: any = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object') {
        const resp = exceptionResponse as any;
        message = resp.message || message;
        errors = Array.isArray(resp.message) ? resp.message : undefined;
        if (errors) message = 'Error de validación';
      }
    } else {
      // Log del error real (no expuesto al cliente)
      this.logger.error(
        `Error no manejado en ${request.method} ${request.url}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    }

    response.status(status).json({
      statusCode: status,
      message,
      ...(errors && { errors }),
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}

