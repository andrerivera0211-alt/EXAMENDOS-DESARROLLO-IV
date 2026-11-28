import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

export interface IDialogoData {
  titulo: string;
  texto: string;
  textoAceptar?: string;
  textoCancelar?: string;
}

@Component({
  selector: 'app-dialogo-general',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './dialogo-general.html',
})
export class DialogoGeneral {
  readonly data = inject<IDialogoData>(MAT_DIALOG_DATA);
}
