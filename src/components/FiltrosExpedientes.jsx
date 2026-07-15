function FiltrosExpedientes({ filtros, onCambiarFiltro, onLimpiarFiltros }) {
  return (
    <section className="filtros-expedientes" aria-label="Filtros de expedientes">
      <label className="campo-filtro">
        <span className="campo-filtro__label">Buscar</span>
        <input
          type="text"
          value={filtros.busqueda}
          onChange={(evento) => onCambiarFiltro('busqueda', evento.target.value)}
          placeholder="Buscar por expediente o estudiante..."
        />
      </label>

      <label className="campo-filtro">
        <span className="campo-filtro__label">Estado</span>
        <select value={filtros.estado} onChange={(evento) => onCambiarFiltro('estado', evento.target.value)}>
          <option value="Todos">Todos</option>
          <option value="Pendiente">Pendiente</option>
          <option value="Próximo al límite">Próximo al límite</option>
          <option value="Aprobado">Aprobado</option>
          <option value="Observado">Observado</option>
        </select>
      </label>

      <label className="campo-filtro">
        <span className="campo-filtro__label">Días</span>
        <select value={filtros.dias} onChange={(evento) => onCambiarFiltro('dias', evento.target.value)}>
          <option value="Todos">Todos</option>
          <option value="menos-5">Menos de 5 días</option>
          <option value="5-10">Entre 5 y 10 días</option>
          <option value="mas-10">Más de 10 días</option>
        </select>
      </label>

      <button type="button" className="boton-secundario boton-secundario--filtro" onClick={onLimpiarFiltros}>
        Limpiar filtros
      </button>
    </section>
  );
}

export default FiltrosExpedientes;
