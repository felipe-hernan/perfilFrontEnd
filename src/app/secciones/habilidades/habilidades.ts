import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Habilidad } from '../../models/habilidad';
import { CirculoPorcentaje } from '../../shared/circulo-porcentaje/circulo-porcentaje';

@Component({
  selector: 'app-habilidades',
  imports: [CirculoPorcentaje],
  templateUrl: './habilidades.html',
  styleUrl: './habilidades.css',
})
export class Habilidades {
  protected readonly habilidades = httpResource<Habilidad[]>(
    () => `${environment.apiUrl}/habilidades`,
    { defaultValue: [] },
  );
}