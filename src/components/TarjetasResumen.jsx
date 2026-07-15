function TarjetaResumen({ titulo, valor, icono, colorClass }) {
  return (
    <article className={`tarjeta-resumen ${colorClass}`}>
      <div className="tarjeta-resumen__icono" aria-hidden="true">{icono}</div>
      <div>
        <h2 className="tarjeta-resumen__titulo">{titulo}</h2>
        <p className="tarjeta-resumen__valor">{valor}</p>
      </div>
    </article>
  );
}

function TarjetasResumen({ totales }) {
  return (
    <section className="tarjetas-resumen" aria-label="Resumen de expedientes">
      <TarjetaResumen titulo="Total asignados" valor={totales.totalAsignados} icono="📄" colorClass="tarjeta-resumen--azul" />
      <TarjetaResumen titulo="Pendientes" valor={totales.pendientes} icono="⏳" colorClass="tarjeta-resumen--amarillo" />
      <TarjetaResumen titulo="Próximos al límite" valor={totales.proximosLimite} icono="⚠️" colorClass="tarjeta-resumen--rojo" />
      <TarjetaResumen titulo="Dictaminados" valor={totales.dictaminados} icono="✅" colorClass="tarjeta-resumen--verde" />
    </section>
  );
}

export default TarjetasResumen;
