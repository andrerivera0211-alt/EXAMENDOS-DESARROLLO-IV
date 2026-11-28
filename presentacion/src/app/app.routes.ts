import { Routes } from '@angular/router';
import { authGuard } from './shared/helpers/auth.guard';
import { Roles } from './shared/models/roles';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    data: { rol: Roles.Admin },
    loadComponent: () => import('./components/admin/admin').then((m) => m.AdminComponent),
  },
  {
    path: 'persona',
    canActivate: [authGuard],
    data: { rol: Roles.Persona },
    loadComponent: () => import('./components/persona/persona').then((m) => m.PersonaComponent),
  },
  {
    path: 'alumno',
    canActivate: [authGuard],
    data: { rol: Roles.Alumno },
    loadComponent: () => import('./components/alumno/alumno').then((m) => m.AlumnoComponent),
  },
  {
    path: 'profesor',
    canActivate: [authGuard],
    data: { rol: Roles.Profesor },
    loadComponent: () => import('./components/profesor/profesor').then((m) => m.ProfesorComponent),
  },
  {
    path: 'socio',
    canActivate: [authGuard],
    data: { rol: Roles.Socio },
    loadComponent: () => import('./components/socio/socio').then((m) => m.SocioComponent),
  },
  {
    path: 'doctor',
    canActivate: [authGuard],
    data: { rol: Roles.Doctor },
    loadComponent: () => import('./components/doctor/doctor').then((m) => m.DoctorComponent),
  },
  { path: '**', redirectTo: 'login' },
];
