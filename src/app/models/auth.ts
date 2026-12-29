export type Rol = 'ADMIN' | 'EDITOR';

export interface LoginResponse {
  token: string;
  tipo: string;
  expiraEnSegundos: number;
  email: string;
  rol: Rol;
}