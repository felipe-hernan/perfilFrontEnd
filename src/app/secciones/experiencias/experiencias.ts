import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Experiencia } from '../../models/experiencia';

@Component({
  selector: 'app-experiencias',
  templateUrl: './experiencias.html',
  styleUrl: './experiencias.css',
})
export class Experiencias {
  protected readonly experiencias = httpResource<Experiencia[]>(
    () => `${environment.apiUrl}/experiencias`,
    { defaultValue: [] },
  );

  protected periodo(e: Experiencia): string {
    return `${e.anioInicio} - ${e.anioFin ?? 'Actualidad'}`;
  }
}