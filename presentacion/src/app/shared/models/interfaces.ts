export interface IToken {
  token: string;
  tkRef: string;
}

export interface ICredenciales {
  idUsuario: string;
  passw: string;
}

export interface ITokenPayload {
  sub: string;
  rol: number;
  nom: string;
  exp: number;
}

export interface IAdmin {
  idUsuario: string;
  nombre: string;
  correo: string;
  direccion: string;
}

export interface ISocio {
  idUsuario: string;
  nombre: string;
  apellido1: string;
  apellido2: string;
  fechaNac: string;
  telefono?: string | null;
  celular: string;
  correo: string;
}
