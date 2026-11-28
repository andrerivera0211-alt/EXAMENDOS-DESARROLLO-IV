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
import { IAdmin } from '../../../shared/models/interfaces';

export interface IAdminDialogData {
  titulo: string;
  registro?: IAdmin;
}

@Component({
  selector: 'app-frm-admin',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormRoot,
    FormField,
  ],
  templateUrl: './frm-admin.html',
  styleUrl: './frm-admin.css',
})
export class FrmAdmin implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<FrmAdmin, IAdmin | undefined>);
  readonly data = inject<IAdminDialogData>(MAT_DIALOG_DATA);
  readonly esEdicion = this.data.registro !== undefined;

  readonly objAdmin = signal<IAdmin>({
    idUsuario: '',
    nombre: '',
    correo: '',
    direccion: '',
  });

  readonly frmAdmin = form(
    this.objAdmin,
    (s) => {
      disabled(s.idUsuario, () => this.esEdicion);
      required(s.idUsuario, { message: 'El idUsuario es obligatorio' });
      maxLength(s.idUsuario, 15, { message: 'Máximo 15 caracteres' });

      required(s.nombre, { message: 'El nombre es obligatorio' });
      maxLength(s.nombre, 70, { message: 'Máximo 70 caracteres' });

      required(s.correo, { message: 'El correo es obligatorio' });
      maxLength(s.correo, 100, { message: 'Máximo 100 caracteres' });

      required(s.direccion, { message: 'La dirección es obligatoria' });
      maxLength(s.direccion, 255, { message: 'Máximo 255 caracteres' });
    },
    {
      submission: {
        action: async () => {
          this.dialogRef.close(this.objAdmin());
        },
      },
    }
  );

  ngOnInit(): void {
    if (this.data.registro) {
      this.objAdmin.set({ ...this.data.registro });
    }
  }
}
