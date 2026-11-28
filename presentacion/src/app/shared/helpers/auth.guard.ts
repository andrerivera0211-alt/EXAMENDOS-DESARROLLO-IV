import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Roles, RUTA_POR_ROL } from '../models/roles';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.estaAutenticado()) {
    router.navigate(['/login']);
    return false;
  }

  const rolUsuario = authService.rolActual();
  if (rolUsuario === null) {
    authService.limpiarSesion();
    return false;
  }

  if (rolUsuario === Roles.Admin) {
    return true;
  }

  const rolRequerido = route.data['rol'] as number | undefined;
  if (rolRequerido !== undefined && rolUsuario !== rolRequerido) {
    const rutaPropia = RUTA_POR_ROL[rolUsuario] ?? '/login';
    router.navigate([rutaPropia]);
    return false;
  }

  return true;
};
