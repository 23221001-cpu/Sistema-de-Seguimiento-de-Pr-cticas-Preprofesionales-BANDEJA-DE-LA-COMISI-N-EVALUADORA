function ModalObservaciones({ abierto, onCerrar, expediente }) {
  if (!abierto) {
    return null;
  }

  return (
    <div className="modal-superpuesto" role="dialog" aria-modal="true" aria-labelledby="modal-observaciones-titulo" onClick={onCerrar}>
      <div className="modal-contenido" onClick={(evento) => evento.stopPropagation()}>
        <h2 id="modal-observaciones-titulo" className="modal-contenido__titulo">Observaciones de la Comisión Evaluadora</h2>
        <ul className="modal-lista">
          {expediente.observaciones.map((observacion) => (
            <li key={observacion}>{observacion}</li>
          ))}
        </ul>
        <div className="modal-grilla">
          <div className="modal-grilla__dato">
            <strong>Documento observado:</strong> {expediente.detalleObservaciones.documento}
          </div>
          <div className="modal-grilla__dato">
            <strong>Emitido por:</strong> {expediente.detalleObservaciones.emitidoPor}
          </div>
        </div>
        <div className="modal-acciones">
          <button type="button" className="boton-secundario" onClick={onCerrar}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalObservaciones;
