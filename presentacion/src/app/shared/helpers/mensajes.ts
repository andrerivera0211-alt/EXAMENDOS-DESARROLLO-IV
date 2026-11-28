export function mensajePorEstado(status: number): string {
  switch (status) {
    case 200:
      return 'Operación realizada correctamente.';
    case 201:
      return 'Registro creado correctamente.';
    case 204:
      return 'No existe el registro o no hubo cambios.';
    case 400:
      return 'Datos inválidos.';
    case 401:
      return 'Sesión inválida.';
    case 409:
      return 'El idUsuario o correo ya existe.';
    default:
      return 'Ocurrió un error al procesar la solicitud.';
  }
}
