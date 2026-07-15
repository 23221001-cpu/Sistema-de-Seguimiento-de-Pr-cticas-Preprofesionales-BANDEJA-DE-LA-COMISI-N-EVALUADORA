function EtiquetaEstado({ estado }) {
  const estilos = {
    Pendiente: 'etiqueta etiqueta--pendiente',
    Aprobado: 'etiqueta etiqueta--aprobado',
    Observado: 'etiqueta etiqueta--observado',
  };

  return <span className={estilos[estado] || 'etiqueta'}>{estado}</span>;
}

export default EtiquetaEstado;
