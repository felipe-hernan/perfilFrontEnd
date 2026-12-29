import { HttpErrorResponse } from '@angular/common/http';

/** Convierte un error HTTP en un mensaje para mostrar al usuario. */
export function mensajeDeError(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'No se pudo conectar con el servidor.';
    }
    const detalle = error.error?.detail;
    if (typeof detalle === 'string') {
      return detalle;
    }
  }
  return 'Ocurrió un error inesperado.';
}