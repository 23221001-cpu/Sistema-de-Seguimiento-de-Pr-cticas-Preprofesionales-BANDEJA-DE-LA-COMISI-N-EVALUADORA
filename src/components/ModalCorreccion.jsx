import SpinnerCarga from './SpinnerCarga';

function ModalCorreccion({ abierto, onCerrar, archivoSeleccionado, errorArchivo, cargando, onSeleccionArchivo, onEnviar }) {
  if (!abierto) {
    return null;
  }

  return (
    <div className="modal-superpuesto" role="dialog" aria-modal="true" aria-labelledby="modal-correccion-titulo" onClick={onCerrar}>
      <div className="modal-correccion" onClick={(evento) => evento.stopPropagation()}>
        <h2 id="modal-correccion-titulo" className="modal-correccion__titulo">Subir documento corregido</h2>

        <label className="tarjeta__etiqueta" htmlFor="archivo-correccion">
          Seleccionar archivo
        </label>
        <input
          id="archivo-correccion"
          className="input-file"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={onSeleccionArchivo}
          aria-describedby="error-archivo"
        />

        {errorArchivo ? <div id="error-archivo" className="error-texto">{errorArchivo}</div> : null}
        {archivoSeleccionado ? <div className="error-texto">Archivo listo para enviar: {archivoSeleccionado.name}</div> : null}

        <div className="modal-acciones">
          <button type="button" className="boton-secundario" onClick={onCerrar} disabled={cargando}>
            Cancelar
          </button>
          <button type="button" className="boton-primario" onClick={onEnviar} disabled={cargando}>
            {cargando ? <SpinnerCarga texto="Enviando..." /> : 'Enviar corrección'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalCorreccion;
