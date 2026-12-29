import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Educacion } from '../../models/educacion';

@Component({
  selector: 'app-educaciones',
  templateUrl: './educaciones.html',
  styleUrl: './educaciones.css',
})
export class Educaciones {
  protected readonly educaciones = httpResource<Educacion[]>(
    () => `${environment.apiUrl}/educaciones`,
    { defaultValue: [] },
  );

  protected periodo(e: Educacion): string {
    if (e.anioFin === null) return `${e.anioInicio} - En curso`;
    return e.anioInicio === e.anioFin ? `${e.anioInicio}` : `${e.anioInicio} - ${e.anioFin}`;
  }
}