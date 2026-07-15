export function validarArchivo(archivo) {
  if (!archivo) {
    return 'Debes seleccionar un archivo para continuar.';
  }

  const permitido = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    .includes(archivo.type);

  if (!permitido) {
    return 'Solo se permiten archivos PDF o Word.';
  }

  return '';
}
