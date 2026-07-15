export function validarNota(nota) {
  if (nota === '' || nota === null || nota === undefined) {
    return 'La nota final es obligatoria.';
  }

  const valor = Number(nota);
  if (Number.isNaN(valor)) {
    return 'La nota debe ser un número.';
  }

  if (valor < 0 || valor > 20) {
    return 'La nota debe estar entre 0 y 20.';
  }

  return '';
}

export function validarObservaciones(texto) {
  const valor = (texto ?? '').trim();
  if (!valor) {
    return 'Las correcciones requeridas son obligatorias.';
  }

  if (valor.length < 20) {
    return 'Debe escribir al menos 20 caracteres.';
  }

  if (valor.length > 1000) {
    return 'El texto no puede superar los 1000 caracteres.';
  }

  return '';
}

export function validarFormularioDictamen({ resultado, nota, observaciones }) {
  if (!resultado) {
    return { error: 'Seleccione un resultado de evaluación.', campo: 'resultado' };
  }

  if (resultado === 'Aprobado') {
    const errorNota = validarNota(nota);
    return errorNota ? { error: errorNota, campo: 'nota' } : { error: '', campo: '' };
  }

  const errorObservaciones = validarObservaciones(observaciones);
  return errorObservaciones ? { error: errorObservaciones, campo: 'observaciones' } : { error: '', campo: '' };
}
