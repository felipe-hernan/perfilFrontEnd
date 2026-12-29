import { Component } from '@angular/core';

import { Presentacion } from './secciones/presentacion/presentacion';
import { Experiencias } from './secciones/experiencias/experiencias';
import { Educaciones } from './secciones/educaciones/educaciones';
import { Habilidades } from './secciones/habilidades/habilidades';
import { Proyectos } from './secciones/proyectos/proyectos';

@Component({
  selector: 'app-root',
  imports: [Presentacion, Experiencias, Educaciones, Habilidades, Proyectos],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}