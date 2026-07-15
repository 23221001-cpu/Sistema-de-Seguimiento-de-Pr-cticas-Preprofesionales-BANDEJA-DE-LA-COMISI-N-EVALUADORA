function EtiquetaPrioridad({ prioridad, diasRestantes }) {
  const claseBase = 'etiqueta prioridad';
  const clases = {
    Urgente: `${claseBase} prioridad--urgente`,
    Alta: `${claseBase} prioridad--alta`,
    Media: `${claseBase} prioridad--media`,
    Normal: `${claseBase} prioridad--normal`,
    Finalizado: `${claseBase} prioridad--finalizado`,
  };

  const texto = prioridad === 'Urgente' ? '1 día restante' : `Quedan ${diasRestantes} días`;

  return <span className={clases[prioridad] || claseBase}>{texto}</span>;
}

export default EtiquetaPrioridad;
