import { Component, OnInit, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, required } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { ICredenciales } from '../../shared/models/interfaces';
import { RUTA_POR_ROL } from '../../shared/models/roles';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    FormRoot,
    FormField,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly errorLogin = signal(false);

  readonly credenciales = signal<ICredenciales>({
    idUsuario: '',
    passw: '',
  });

  readonly frmLogin = form(
    this.credenciales,
    (s) => {
      required(s.idUsuario, { message: 'El usuario es obligatorio' });
      required(s.passw, { message: 'La contraseña es obligatoria' });
    },
    {
      submission: {
        action: async () => {
          this.iniciarSesion();
        },
      },
    }
  );

  ngOnInit(): void {
    if (this.authService.estaAutenticado()) {
      this.navegarSegunRol();
    }
  }

  private iniciarSesion(): void {
    this.errorLogin.set(false);
    this.authService.login(this.credenciales()).subscribe((ok) => {
      if (ok) {
        this.navegarSegunRol();
      } else {
        this.errorLogin.set(true);
      }
    });
  }

  private navegarSegunRol(): void {
    const rol = this.authService.rolActual();
    const ruta = rol !== null ? (RUTA_POR_ROL[rol] ?? '/login') : '/login';
    this.router.navigate([ruta]);
  }
}
