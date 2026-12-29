import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { Encabezado } from './shared/encabezado/encabezado';
import { Pie } from './shared/pie/pie';
import { AvisoServidor } from './shared/aviso-servidor/aviso-servidor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Encabezado, Pie, AvisoServidor],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor() {
    // Al saltar a una sección, deja 80px arriba para que el encabezado fijo no tape el título
    inject(ViewportScroller).setOffset([0, 80]);
  }
}