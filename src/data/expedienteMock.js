export const expedienteMock = {
  codigo: 'EXP-2026-00125',
  empresa: 'Sistemas Andinos S.A.C.',
  fechaEntrega: '08/07/2026',
  estadoActual: 'OBSERVADO',
  estados: [
    {
      nombre: 'Entregado',
      fecha: '08/07/2026',
      estado: 'completado',
      icono: '✓',
    },
    {
      nombre: 'En Comisión',
      fecha: '10/07/2026',
      estado: 'completado',
      icono: '✓',
    },
    {
      nombre: 'Observado',
      fecha: '14/07/2026',
      estado: 'actual',
      icono: '!',
    },
    {
      nombre: 'Sustentación',
      fecha: 'Pendiente',
      estado: 'pendiente',
      icono: '',
    },
  ],
  observaciones: [
    'Corregir el formato de la carta de presentación.',
    'Adjuntar la constancia firmada por la empresa.',
    'Actualizar las fechas del cronograma de prácticas.',
    'Revisar la redacción del informe final.',
  ],
  detalleObservaciones: {
    documento: 'Informe_de_practicas.pdf',
    emitidoPor: 'Comisión Evaluadora',
    fechaObservacion: '14/07/2026',
  },
  alerta: {
    titulo: 'Tu expediente tiene observaciones',
    mensaje: 'Debes corregir y volver a presentar los documentos observados por la comisión evaluadora.',
    fechaLimite: '17/07/2026',
    diasHabiles: 3,
  },
};
