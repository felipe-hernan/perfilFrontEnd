import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-circulo-porcentaje',
  templateUrl: './circulo-porcentaje.html',
  styleUrl: './circulo-porcentaje.css',
})
export class CirculoPorcentaje {
  readonly porcentaje = input.required<number>();
  readonly etiqueta = input.required<string>();

  protected readonly radio = 52;
  protected readonly circunferencia = 2 * Math.PI * this.radio;

  /** Cuánto del borde queda "sin pintar": 0 = círculo completo. */
  protected readonly desplazamiento = computed(() => {
    const p = Math.min(100, Math.max(0, this.porcentaje()));
    return this.circunferencia * (1 - p / 100);
  });
}