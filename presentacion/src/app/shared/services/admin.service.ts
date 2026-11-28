import { Injectable } from '@angular/core';
import { IAdmin } from '../models/interfaces';
import { BaseCrudService } from './base-crud.service';

@Injectable({
  providedIn: 'root',
})
export class AdminService extends BaseCrudService<IAdmin> {
  protected override readonly recurso = 'admin';
}
