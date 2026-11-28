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
import { ISocio } from '../../shared/models/interfaces';
import { SocioService } from '../../shared/services/socio.service';
import { DialogoGeneral } from '../forms/dialogo-general/dialogo-general';
import { FrmSocio } from '../forms/frm-socio/frm-socio';

@Component({
  selector: 'app-socio',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    FormField,
  ],
  templateUrl: './socio.html',
  styleUrl: './socio.css',
})
export class SocioComponent implements OnInit {
  private readonly socioService = inject(SocioService);
  private readonly dialog = inject(MatDialog);

  readonly registros = signal<ISocio[]>([]);
  readonly columnas: string[] = [
    'idUsuario',
    'nombre',
    'apellido1',
    'apellido2',
    'fechaNac',
    'telefono',
    'celular',
    'correo',
    'acciones',
  ];

  readonly filtro = signal({ nombre: '', apellido1: '' });
  readonly frmFiltro = form(this.filtro);

  ngOnInit(): void {
    this.cargarLista();
  }

  cargarLista(): void {
    this.socioService.filtrar(this.filtro()).subscribe({
      next: (lista) => this.registros.set(lista),
      error: (err: HttpErrorResponse) => this.mostrarMensaje('Error', mensajePorEstado(err.status)),
    });
  }

  limpiarFiltro(): void {
    this.filtro.set({ nombre: '', apellido1: '' });
    this.cargarLista();
  }

  abrirNuevo(): void {
    const ref = this.dialog.open<FrmSocio, unknown, ISocio | undefined>(FrmSocio, {
      width: '500px',
      disableClose: true,
      data: { titulo: 'Nuevo Socio' },
    });

    ref.afterClosed().subscribe((datos) => {
      if (!datos) return;
      this.confirmar(
        'Confirmar creación',
        `¿Desea guardar el socio ${datos.idUsuario}?`,
        () => this.guardarNuevo(datos)
      );
    });
  }

  abrirEditar(registro: ISocio): void {
    const ref = this.dialog.open<FrmSocio, unknown, ISocio | undefined>(FrmSocio, {
      width: '500px',
      disableClose: true,
      data: { titulo: 'Editar Socio', registro },
    });

    ref.afterClosed().subscribe((datos) => {
      if (!datos) return;
      this.confirmar(
        'Confirmar modificación',
        `¿Desea modificar el socio ${registro.idUsuario}?`,
        () => this.guardarEdicion(registro.idUsuario, datos)
      );
    });
  }

  eliminar(registro: ISocio): void {
    this.confirmar(
      'Confirmar eliminación',
      `¿Desea eliminar el socio ${registro.idUsuario}?`,
      () => {
        this.socioService.eliminar(registro.idUsuario).subscribe({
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

  private guardarNuevo(datos: ISocio): void {
    this.socioService.crear(datos).subscribe({
      next: (res) => {
        this.mostrarMensaje('Resultado', mensajePorEstado(res.status));
        this.cargarLista();
      },
      error: (err: HttpErrorResponse) =>
        this.mostrarMensaje('Error', mensajePorEstado(err.status)),
    });
  }

  private guardarEdicion(idUsuario: string, datos: ISocio): void {
    const { idUsuario: _omit, ...cuerpo } = datos;
    this.socioService.actualizar(idUsuario, cuerpo).subscribe({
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
