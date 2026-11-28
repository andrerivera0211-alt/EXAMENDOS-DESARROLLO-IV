import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './shared/services/auth.service';

interface MenuItem {
  label: string;
  route: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly authService = inject(AuthService);

  protected readonly menuItems: MenuItem[] = [
    { label: 'Administrador', route: '/admin' },
    { label: 'Persona', route: '/persona' },
    { label: 'Alumno', route: '/alumno' },
    { label: 'Profesor', route: '/profesor' },
    { label: 'Socio', route: '/socio' },
    { label: 'Doctor', route: '/doctor' },
  ];

  protected cerrarSesion(): void {
    this.authService.logout();
  }
}
