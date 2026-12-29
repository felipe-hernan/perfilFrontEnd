import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';

import { EstadoRed } from './estado-red';

export const estadoRedInterceptor: HttpInterceptorFn = (req, next) => {
  const estado = inject(EstadoRed);
  estado.inicio();
  return next(req).pipe(finalize(() => estado.fin()));
};