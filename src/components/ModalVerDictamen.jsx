function ModalVerDictamen({ abierto, expediente, onCerrar }) {
  if (!abierto || !expediente) {
    return null;
  }

  return (
    <div className="modal-superpuesto" role="dialog" aria-modal="true" aria-labelledby="modal-dictamen-ver-titulo" onClick={onCerrar}>
      <div className="modal-contenido modal-contenido--dictamen" onClick={(evento) => evento.stopPropagation()}>
        <h2 id="modal-dictamen-ver-titulo">Dictamen emitido</h2>
        <div className="modal-grilla">
          <div className="modal-grilla__dato">
            <p><strong>Código:</strong> {expediente.codigo}</p>
            <p><strong>Estudiante:</strong> {expediente.estudiante}</p>
            <p><strong>Resultado:</strong> {expediente.estado}</p>
            {expediente.nota ? <p><strong>Nota:</strong> {expediente.nota}</p> : null}
            {expediente.observaciones ? <p><strong>Observaciones:</strong> {expediente.observaciones}</p> : null}
            <p><strong>Fecha del dictamen:</strong> {expediente.fechaDictamen || 'Pendiente'}</p>
            <p><strong>Docente evaluador:</strong> {expediente.docenteEvaluador || 'Por asignar'}</p>
          </div>
        </div>
        <div className="modal-acciones">
          <button type="button" className="boton-primario" onClick={onCerrar}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}

export default ModalVerDictamen;
