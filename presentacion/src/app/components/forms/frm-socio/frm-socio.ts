import { Component, OnInit, inject, signal } from '@angular/core';
import {
  FormField,
  FormRoot,
  disabled,
  form,
  maxLength,
  required,
} from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ISocio } from '../../../shared/models/interfaces';

export interface ISocioDialogData {
  titulo: string;
  registro?: ISocio;
}

type SocioForm = Omit<ISocio, 'telefono'> & { telefono: string };

@Component({
  selector: 'app-frm-socio',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormRoot,
    FormField,
  ],
  templateUrl: './frm-socio.html',
  styleUrl: './frm-socio.css',
})
export class FrmSocio implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<FrmSocio, ISocio | undefined>);
  readonly data = inject<ISocioDialogData>(MAT_DIALOG_DATA);
  readonly esEdicion = this.data.registro !== undefined;

  readonly objSocio = signal<SocioForm>({
    idUsuario: '',
    nombre: '',
    apellido1: '',
    apellido2: '',
    fechaNac: '',
    telefono: '',
    celular: '',
    correo: '',
  });

  readonly frmSocio = form(
    this.objSocio,
    (s) => {
      disabled(s.idUsuario, () => this.esEdicion);
      required(s.idUsuario, { message: 'El idUsuario es obligatorio' });
      maxLength(s.idUsuario, 15, { message: 'Máximo 15 caracteres' });

      required(s.nombre, { message: 'El nombre es obligatorio' });
      maxLength(s.nombre, 40, { message: 'Máximo 40 caracteres' });

      required(s.apellido1, { message: 'El primer apellido es obligatorio' });
      maxLength(s.apellido1, 15, { message: 'Máximo 15 caracteres' });

      required(s.apellido2, { message: 'El segundo apellido es obligatorio' });
      maxLength(s.apellido2, 15, { message: 'Máximo 15 caracteres' });

      required(s.fechaNac, { message: 'La fecha de nacimiento es obligatoria' });

      maxLength(s.telefono, 10, { message: 'Máximo 10 caracteres' });

      required(s.celular, { message: 'El celular es obligatorio' });
      maxLength(s.celular, 10, { message: 'Máximo 10 caracteres' });

      required(s.correo, { message: 'El correo es obligatorio' });
      maxLength(s.correo, 100, { message: 'Máximo 100 caracteres' });
    },
    {
      submission: {
        action: async () => {
          this.dialogRef.close(this.objSocio());
        },
      },
    }
  );

  ngOnInit(): void {
    if (this.data.registro) {
      this.objSocio.set({
        ...this.data.registro,
        telefono: this.data.registro.telefono ?? '',
      });
    }
  }
}
