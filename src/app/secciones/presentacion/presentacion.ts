import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { Perfil } from '../../models/perfil';

@Component({
  selector: 'app-presentacion',
  templateUrl: './presentacion.html',
  styleUrl: './presentacion.css',
})
export class Presentacion {
  protected readonly perfil = httpResource<Perfil>(() => `${environment.apiUrl}/perfil`);
}