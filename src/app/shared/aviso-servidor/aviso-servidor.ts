import { Component, effect, inject, signal } from '@angular/core';

import { EstadoRed } from '../../core/estado-red';

@Component({
  selector: 'app-aviso-servidor',
  templateUrl: './aviso-servidor.html',
  styleUrl: './aviso-servidor.css',
})
export class AvisoServidor {
  private readonly red = inject(EstadoRed);
  protected readonly visible = signal(false);

  constructor() {
    effect((onCleanup) => {
      if (this.red.hayPendientes()) {
        // Solo se muestra si la espera supera los 3 segundos
        const temporizador = setTimeout(() => this.visible.set(true), 3000);
        onCleanup(() => clearTimeout(temporizador));
      } else {
        this.visible.set(false);
      }
    });
  }
}