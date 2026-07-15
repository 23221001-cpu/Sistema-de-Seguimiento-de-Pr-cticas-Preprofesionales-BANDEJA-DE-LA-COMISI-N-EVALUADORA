export function calcularDiasRestantes(diasTranscurridos) {
  return Math.max(0, 15 - diasTranscurridos);
}

export function determinarPrioridad(diasTranscurridos, estado) {
  if (estado !== 'Pendiente') {
    return 'Finalizado';
  }

  const diasRestantes = calcularDiasRestantes(diasTranscurridos);
  if (diasRestantes <= 1) {
    return 'Urgente';
  }
  if (diasRestantes <= 3) {
    return 'Alta';
  }
  if (diasRestantes <= 7) {
    return 'Media';
  }
  return 'Normal';
}

export function ordenarPorUrgencia(expedientes) {
  const prioridadOrden = {
    Urgente: 0,
    Alta: 1,
    Media: 2,
    Normal: 3,
    Finalizado: 4,
  };

  return [...expedientes].sort((a, b) => {
    const estadoA = a.estado === 'Pendiente' ? 0 : 1;
    const estadoB = b.estado === 'Pendiente' ? 0 : 1;

    if (estadoA !== estadoB) {
      return estadoA - estadoB;
    }

    const prioridadA = prioridadOrden[a.prioridad] ?? 99;
    const prioridadB = prioridadOrden[b.prioridad] ?? 99;

    if (prioridadA !== prioridadB) {
      return prioridadA - prioridadB;
    }

    return a.diasTranscurridos - b.diasTranscurridos;
  });
}
