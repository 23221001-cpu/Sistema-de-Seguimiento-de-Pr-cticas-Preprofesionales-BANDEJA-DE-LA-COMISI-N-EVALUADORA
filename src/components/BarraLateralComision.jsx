function BarraLateralComision({ activo = 'Expedientes asignados' }) {
  const items = [
    'Inicio',
    'Expedientes asignados',
    'Dictámenes emitidos',
    'Notificaciones',
    'Configuración',
  ];

  return (
    <aside className="barra-lateral barra-lateral--comision">
      <div>
        <div className="barra-lateral__titulo">Sistema de<br />Prácticas</div>
        <div className="barra-lateral__seccion">Comisión Evaluadora</div>
      </div>

      <nav className="barra-lateral__menu" aria-label="Menú de comisión">
        {items.map((item) => {
          const esActivo = item === activo;
          return (
            <button
              key={item}
              type="button"
              className={`barra-lateral__item ${esActivo ? 'barra-lateral__item--activo' : ''}`}
              aria-current={esActivo ? 'page' : undefined}
            >
              {item}
            </button>
          );
        })}
      </nav>

      <button type="button" className="barra-lateral__cerrar">
        Cerrar sesión
      </button>
    </aside>
  );
}

export default BarraLateralComision;
