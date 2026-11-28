import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { mensajePorEstado } from '../../shared/helpers/mensajes';
import { IAdmin } from '../../shared/models/interfaces';
import { AdminService } from '../../shared/services/admin.service';
import { DialogoGeneral } from '../forms/dialogo-general/dialogo-general';
import { FrmAdmin } from '../forms/frm-admin/frm-admin';

@Component({
  selector: 'app-admin',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    FormField,
  ],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly dialog = inject(MatDialog);

  readonly registros = signal<IAdmin[]>([]);
  readonly columnas: string[] = ['idUsuario', 'nombre', 'correo', 'direccion', 'acciones'];

  readonly filtro = signal({ nombre: '', correo: '' });
  readonly frmFiltro = form(this.filtro);

  ngOnInit(): void {
    this.cargarLista();
  }

  cargarLista(): void {
    this.adminService.filtrar(this.filtro()).subscribe({
      next: (lista) => this.registros.set(lista),
      error: (err: HttpErrorResponse) => this.mostrarMensaje('Error', mensajePorEstado(err.status)),
    });
  }

  limpiarFiltro(): void {
    this.filtro.set({ nombre: '', correo: '' });
    this.cargarLista();
  }

  abrirNuevo(): void {
    const ref = this.dialog.open<FrmAdmin, unknown, IAdmin | undefined>(FrmAdmin, {
      width: '480px',
      disableClose: true,
      data: { titulo: 'Nuevo Administrador' },
    });

    ref.afterClosed().subscribe((datos) => {
      if (!datos) return;
      this.confirmar(
        'Confirmar creación',
        `¿Desea guardar el administrador ${datos.idUsuario}?`,
        () => this.guardarNuevo(datos)
      );
    });
  }

  abrirEditar(registro: IAdmin): void {
    const ref = this.dialog.open<FrmAdmin, unknown, IAdmin | undefined>(FrmAdmin, {
      width: '480px',
      disableClose: true,
      data: { titulo: 'Editar Administrador', registro },
    });

    ref.afterClosed().subscribe((datos) => {
      if (!datos) return;
      this.confirmar(
        'Confirmar modificación',
        `¿Desea modificar el administrador ${registro.idUsuario}?`,
        () => this.guardarEdicion(registro.idUsuario, datos)
      );
    });
  }

  eliminar(registro: IAdmin): void {
    this.confirmar(
      'Confirmar eliminación',
      `¿Desea eliminar el administrador ${registro.idUsuario}?`,
      () => {
        this.adminService.eliminar(registro.idUsuario).subscribe({
          next: (res) => {
            this.mostrarMensaje('Resultado', mensajePorEstado(res.status));
            this.cargarLista();
          },
          error: (err: HttpErrorResponse) =>
            this.mostrarMensaje('Error', mensajePorEstado(err.status)),
        });
      }
    );
  }

  private guardarNuevo(datos: IAdmin): void {
    this.adminService.crear(datos).subscribe({
      next: (res) => {
        this.mostrarMensaje('Resultado', mensajePorEstado(res.status));
        this.cargarLista();
      },
      error: (err: HttpErrorResponse) =>
        this.mostrarMensaje('Error', mensajePorEstado(err.status)),
    });
  }

  private guardarEdicion(idUsuario: string, datos: IAdmin): void {
    const { idUsuario: _omit, ...cuerpo } = datos;
    this.adminService.actualizar(idUsuario, cuerpo).subscribe({
      next: (res) => {
        this.mostrarMensaje('Resultado', mensajePorEstado(res.status));
        this.cargarLista();
      },
      error: (err: HttpErrorResponse) =>
        this.mostrarMensaje('Error', mensajePorEstado(err.status)),
    });
  }

  private confirmar(titulo: string, texto: string, accion: () => void): void {
    const ref = this.dialog.open(DialogoGeneral, {
      width: '360px',
      data: {
        titulo,
        texto,
        textoAceptar: 'Sí',
        textoCancelar: 'No',
      },
    });
    ref.afterClosed().subscribe((ok) => {
      if (ok) accion();
    });
  }

  private mostrarMensaje(titulo: string, texto: string): void {
    this.dialog.open(DialogoGeneral, {
      width: '360px',
      data: {
        titulo,
        texto,
        textoAceptar: 'Aceptar',
      },
    });
  }
}
