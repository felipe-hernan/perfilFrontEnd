import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.token();

  // El token solo se manda a NUESTRA API, nunca a otros sitios
  const esNuestraApi = req.url.startsWith(environment.apiUrl);
  const peticion = token && esNuestraApi
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(peticion).pipe(
    catchError((error: unknown) => {
      const esLogin = req.url.endsWith('/auth/login');
      if (error instanceof HttpErrorResponse && error.status === 401 && token && !esLogin) {
        // El backend rechazó el token (venció o es inválido)
        auth.cerrarSesion(false);
        router.navigate(['/login'], { queryParams: { vencida: 1 } });
      }
      return throwError(() => error);
    }),
  );
};