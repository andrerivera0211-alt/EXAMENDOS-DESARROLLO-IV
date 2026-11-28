import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ICredenciales, IToken } from '../models/interfaces';
import { TokenService } from './token.service';

const AUTH_URL = `${environment.apiUrl}/auth`;

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly router = inject(Router);

  readonly sesionActiva = signal<boolean>(this.tieneSesion());
  readonly rolActual = signal<number | null>(this.obtenerRol());
  readonly nombreActual = signal<string>(this.obtenerNombre());

  login(credenciales: ICredenciales): Observable<boolean> {
    return this.http.patch<IToken>(`${AUTH_URL}/login`, credenciales).pipe(
      tap((tokens) => this.guardarSesion(tokens)),
      map(() => true),
      catchError(() => of(false))
    );
  }

  refresh(): Observable<IToken> {
    const idUsuario = this.obtenerIdUsuario();
    const tkRef = this.tokenService.refreshToken ?? '';
    return this.http
      .patch<IToken>(`${AUTH_URL}/refresh`, { idUsuario, tkRef })
      .pipe(tap((tokens) => this.guardarSesion(tokens)));
  }

  logout(): void {
    const idUsuario = this.obtenerIdUsuario();
    if (idUsuario) {
      this.http.patch<void>(`${AUTH_URL}/logout/${idUsuario}`, {}).subscribe({
        complete: () => this.limpiarSesion(),
        error: () => this.limpiarSesion(),
      });
    } else {
      this.limpiarSesion();
    }
  }

  limpiarSesion(): void {
    this.tokenService.removeTokens();
    this.sesionActiva.set(false);
    this.rolActual.set(null);
    this.nombreActual.set('');
    this.router.navigate(['/login']);
  }

  estaAutenticado(): boolean {
    return !!this.tokenService.token && this.tokenService.decodeToken() !== null;
  }

  private guardarSesion(tokens: IToken): void {
    this.tokenService.setTokens(tokens);
    this.sesionActiva.set(true);
    this.rolActual.set(this.obtenerRol());
    this.nombreActual.set(this.obtenerNombre());
  }

  private tieneSesion(): boolean {
    return !!this.tokenService.token && this.tokenService.decodeToken() !== null;
  }

  private obtenerIdUsuario(): string {
    return this.tokenService.decodeToken()?.sub ?? '';
  }

  private obtenerRol(): number | null {
    const payload = this.tokenService.decodeToken();
    return payload !== null && payload.rol !== undefined ? Number(payload.rol) : null;
  }

  private obtenerNombre(): string {
    return this.tokenService.decodeToken()?.nom ?? '';
  }
}
