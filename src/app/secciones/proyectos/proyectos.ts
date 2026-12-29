import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Proyecto } from '../../models/proyecto';

@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
})
export class Proyectos {
  protected readonly proyectos = httpResource<Proyecto[]>(
    () => `${environment.apiUrl}/proyectos`,
    { defaultValue: [] },
  );
}