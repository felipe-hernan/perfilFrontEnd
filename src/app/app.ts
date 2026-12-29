import { Component } from '@angular/core';

import { Encabezado } from './shared/encabezado/encabezado';
import { Pie } from './shared/pie/pie';
import { AvisoServidor } from './shared/aviso-servidor/aviso-servidor';
import { Presentacion } from './secciones/presentacion/presentacion';
import { Experiencias } from './secciones/experiencias/experiencias';
import { Educaciones } from './secciones/educaciones/educaciones';
import { Habilidades } from './secciones/habilidades/habilidades';
import { Proyectos } from './secciones/proyectos/proyectos';

@Component({
  selector: 'app-root',
  imports: [Encabezado, Pie, AvisoServidor, Presentacion, Experiencias, Educaciones, Habilidades, Proyectos],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}