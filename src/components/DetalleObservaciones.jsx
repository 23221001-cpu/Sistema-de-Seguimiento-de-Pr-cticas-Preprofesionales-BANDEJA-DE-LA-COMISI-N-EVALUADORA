function DetalleObservaciones({ detalle, onDescargar }) {
  return (
    <section className="detalle-observaciones" aria-labelledby="detalle-titulo">
      <div className="detalle-observaciones__lista">
        <h2 id="detalle-titulo" className="tarjeta__titulo">Detalle de observaciones</h2>
        <ul>
          <li>Corregir el formato de la carta de presentación.</li>
          <li>Adjuntar la constancia firmada por la empresa.</li>
          <li>Actualizar las fechas del cronograma de prácticas.</li>
          <li>Revisar la redacción del informe final.</li>
        </ul>
      </div>

      <div className="detalle-observaciones__datos">
        <h4>Documento observado</h4>
        <p>{detalle.documento}</p>
        <h4>Emitido por</h4>
        <p>{detalle.emitidoPor}</p>
        <h4>Fecha de observación</h4>
        <p>{detalle.fechaObservacion}</p>
        <button type="button" className="boton-primario" onClick={onDescargar}>
          Descargar observaciones
        </button>
      </div>
    </section>
  );
}

export default DetalleObservaciones;
