function Paginacion({ paginaActual, totalPaginas, onAnterior, onSiguiente }) {
  return (
    <div className="paginacion" aria-label="Paginación">
      <button type="button" className="boton-secundario" onClick={onAnterior} disabled={paginaActual === 1}>
        Anterior
      </button>
      <span className="paginacion__pagina">Página {paginaActual} de {totalPaginas}</span>
      <button type="button" className="boton-secundario" onClick={onSiguiente} disabled={paginaActual === totalPaginas}>
        Siguiente
      </button>
    </div>
  );
}

export default Paginacion;
