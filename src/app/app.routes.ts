import { Routes } from '@angular/router';

import { Inicio } from './paginas/inicio/inicio';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Felipe Burgos | Portfolio' },
  {
    path: 'login',
    loadComponent: () => import('./paginas/login/login').then((m) => m.Login),
    title: 'Entrar | Felipe Burgos',
  },
  { path: '**', redirectTo: '' },
];