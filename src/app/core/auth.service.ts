import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { LoginResponse, Rol } from '../models/auth';

interface Sesion {
  token: string;
  email: string;
  rol: Rol;
  expira: number; // milisegundos desde 1970 (como Date.now())
}

const CLAVE = 'perfil.sesion';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly sesion = signal<Sesion | null>(this.leerGuardada());
  private temporizador?: ReturnType<typeof setTimeout>;

  readonly token = computed(() => this.sesion()?.token ?? null);
  readonly email = computed(() => this.sesion()?.email ?? null);
  readonly rol = computed(() => this.sesion()?.rol ?? null);
  readonly autenticado = computed(() => this.sesion() !== null);
  readonly puedeEditar = computed(() => this.rol() === 'ADMIN' || this.rol() === 'EDITOR');
  readonly esAdmin = computed(() => this.rol() === 'ADMIN');

  constructor() {
    const s = this.sesion();
    if (s) {
      this.programarVencimiento(s.expira);
    }
  }

  login(email: string, password: string): Observable<void> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password })
      .pipe(
        map((r) => {
          this.guardar({
            token: r.token,
            email: r.email,
            rol: r.rol,
            expira: Date.now() + r.expiraEnSegundos * 1000,
          });
        }),
      );
  }

  cerrarSesion(irAlInicio = true): void {
    clearTimeout(this.temporizador);
    this.sesion.set(null);
    sessionStorage.removeItem(CLAVE);
    if (irAlInicio) {
      this.router.navigateByUrl('/');
    }
  }

  private guardar(s: Sesion): void {
    this.sesion.set(s);
    sessionStorage.setItem(CLAVE, JSON.stringify(s));
    this.programarVencimiento(s.expira);
  }

  private leerGuardada(): Sesion | null {
    try {
      const texto = sessionStorage.getItem(CLAVE);
      if (!texto) return null;
      const s = JSON.parse(texto) as Sesion;
      return s.expira > Date.now() ? s : null;
    } catch {
      return null;
    }
  }

  /** Cierra la sesión sola cuando vence el token. */
  private programarVencimiento(expira: number): void {
    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => this.cerrarSesion(false), Math.max(0, expira - Date.now()));
  }
}