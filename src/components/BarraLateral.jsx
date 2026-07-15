const items = [
  'Inicio',
  'Mi expediente',
  'Seguimiento',
  'Notificaciones',
  'Documentos',
];

function BarraLateral({ menuAbierto, onToggleMenu }) {
  return (
    <aside className={`barra-lateral ${menuAbierto ? 'barra-lateral--abierto' : ''}`}>
      <div>
        <div className="barra-lateral__titulo">Sistema de<br />Prácticas</div>
        <div className="barra-lateral__seccion">Portal del Estudiante</div>
      </div>

      <nav className="barra-lateral__menu" aria-label="Menú principal">
        {items.map((item, indice) => {
          const activo = item === 'Seguimiento';
          return (
            <button
              key={item}
              type="button"
              className={`barra-lateral__item ${activo ? 'barra-lateral__item--activo' : ''}`}
              aria-current={activo ? 'page' : undefined}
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

export default BarraLateral;
