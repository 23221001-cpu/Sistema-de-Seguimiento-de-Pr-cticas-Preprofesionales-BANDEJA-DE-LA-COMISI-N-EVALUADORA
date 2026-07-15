function EncabezadoComision() {
  return (
    <header className="encabezado-comision">
      <div>
        <h1 className="encabezado-comision__titulo">Bandeja de expedientes asignados</h1>
        <p className="encabezado-comision__subtitulo">
          Revise y emita el dictamen de los expedientes asignados a la comisión.
        </p>
      </div>

      <div className="encabezado-comision__usuario">
        <div className="encabezado-comision__avatar" aria-hidden="true">CE</div>
        <div>
          <div className="encabezado-comision__nombre">Comisión Evaluadora</div>
          <div className="encabezado-comision__cargo">Docente revisor</div>
        </div>
        <button type="button" className="encabezado-comision__notificacion" aria-label="Ver notificaciones">
          🔔
        </button>
      </div>
    </header>
  );
}

export default EncabezadoComision;
