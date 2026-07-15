function ModalExpediente({ abierto, expediente, onCerrar }) {
  if (!abierto || !expediente) {
    return null;
  }

  return (
    <div className="modal-superpuesto" role="dialog" aria-modal="true" aria-labelledby="modal-expediente-titulo" onClick={onCerrar}>
      <div className="modal-contenido modal-contenido--expediente" onClick={(evento) => evento.stopPropagation()}>
        <h2 id="modal-expediente-titulo">Información del expediente</h2>
        <div className="modal-grilla">
          <div className="modal-grilla__dato">
            <h3>Datos del estudiante</h3>
            <p><strong>Estudiante:</strong> {expediente.estudiante}</p>
            <p><strong>Código:</strong> {expediente.codigo}</p>
            <p><strong>Empresa:</strong> {expediente.empresa}</p>
          </div>
          <div className="modal-grilla__dato">
            <h3>Información de la empresa</h3>
            <p><strong>Razón social:</strong> {expediente.empresa}</p>
            <p><strong>Fecha de recepción:</strong> {expediente.fechaRecepcion}</p>
            <p><strong>Días transcurridos:</strong> {expediente.diasTranscurridos}</p>
            <p><strong>Días restantes:</strong> {Math.max(0, 15 - expediente.diasTranscurridos)}</p>
          </div>
          <div className="modal-grilla__dato">
            <h3>Documentos presentados</h3>
            <ul className="modal-lista">
              {expediente.documentos.map((documento) => (
                <li key={documento}>
                  {documento}
                  <button type="button" className="boton-secundario boton-secundario--documento" onClick={() => window.alert(`Vista simulada de ${documento}`)}>
                    Ver documento
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="modal-acciones">
          <button type="button" className="boton-primario" onClick={onCerrar}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}

export default ModalExpediente;
