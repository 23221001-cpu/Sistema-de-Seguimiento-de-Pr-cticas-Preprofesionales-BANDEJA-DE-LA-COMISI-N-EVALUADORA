function TarjetaExpediente({ expediente }) {
  return (
    <section className="tarjeta" aria-labelledby="expediente-titulo">
      <h2 id="expediente-titulo" className="tarjeta__titulo">Información del expediente</h2>
      <div className="tarjeta__grid">
        <div className="tarjeta__item">
          <span className="tarjeta__etiqueta">Código</span>
          <span className="tarjeta__valor">{expediente.codigo}</span>
        </div>
        <div className="tarjeta__item">
          <span className="tarjeta__etiqueta">Empresa</span>
          <span className="tarjeta__valor">{expediente.empresa}</span>
        </div>
        <div className="tarjeta__item">
          <span className="tarjeta__etiqueta">Fecha de entrega</span>
          <span className="tarjeta__valor">{expediente.fechaEntrega}</span>
        </div>
        <div className="tarjeta__item">
          <span className="tarjeta__etiqueta">Estado actual</span>
          <span className="etiqueta-estado">{expediente.estadoActual}</span>
        </div>
      </div>
    </section>
  );
}

export default TarjetaExpediente;
