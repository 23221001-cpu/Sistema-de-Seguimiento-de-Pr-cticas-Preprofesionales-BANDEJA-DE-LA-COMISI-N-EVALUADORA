function LineaTiempo({ estados }) {
  return (
    <section className="linea-tiempo" aria-label="Estado del trámite">
      <h2 className="linea-tiempo__titulo">Estado del trámite</h2>
      <div className="linea-tiempo__lista">
        {estados.map((estado, indice) => {
          const clasePaso =
            estado.estado === 'completado'
              ? 'linea-tiempo__paso--completado'
              : estado.estado === 'actual'
                ? 'linea-tiempo__paso--actual'
                : 'linea-tiempo__paso--pendiente';

          return (
            <div className={`linea-tiempo__paso ${clasePaso}`} key={estado.nombre}>
              <span className="linea-tiempo__circulo" aria-hidden="true">
                {estado.icono || '○'}
              </span>
              <span className="linea-tiempo__nombre">{estado.nombre}</span>
              <span className="linea-tiempo__fecha">{estado.fecha}</span>
              <span className="linea-tiempo__estado">{estado.estado === 'completado' ? 'completado' : estado.estado === 'actual' ? 'actual' : 'pendiente'}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default LineaTiempo;
