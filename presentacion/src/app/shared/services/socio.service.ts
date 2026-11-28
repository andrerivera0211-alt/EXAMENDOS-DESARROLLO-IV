import { Injectable } from '@angular/core';
import { ISocio } from '../models/interfaces';
import { BaseCrudService } from './base-crud.service';

@Injectable({
  providedIn: 'root',
})
export class SocioService extends BaseCrudService<ISocio> {
  protected override readonly recurso = 'socio';
}
