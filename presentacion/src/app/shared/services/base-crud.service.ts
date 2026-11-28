import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

export abstract class BaseCrudService<T extends { idUsuario: string }> {
  protected readonly http = inject(HttpClient);
  protected abstract readonly recurso: string;

  private get baseUrl(): string {
    return `${environment.apiUrl}/${this.recurso}`;
  }

  listar(): Observable<T[]> {
    return this.http.get<T[] | null>(`${this.baseUrl}/read`).pipe(map((res) => res ?? []));
  }

  filtrar(filtros: Record<string, string>): Observable<T[]> {
    let params = new HttpParams();
    for (const [clave, valor] of Object.entries(filtros)) {
      const limpio = valor.trim();
      if (limpio !== '') {
        params = params.set(clave, limpio);
      }
    }
    if (params.keys().length === 0) {
      return this.listar();
    }
    return this.http
      .get<T[] | null>(`${this.baseUrl}/filtro`, { params })
      .pipe(map((res) => res ?? []));
  }

  crear(datos: T): Observable<HttpResponse<unknown>> {
    return this.http.post(`${this.baseUrl}`, datos, { observe: 'response' });
  }

  actualizar(idUsuario: string, datos: Omit<T, 'idUsuario'>): Observable<HttpResponse<unknown>> {
    return this.http.put(`${this.baseUrl}/${idUsuario}`, datos, { observe: 'response' });
  }

  eliminar(idUsuario: string): Observable<HttpResponse<unknown>> {
    return this.http.delete(`${this.baseUrl}/${idUsuario}`, { observe: 'response' });
  }
}
