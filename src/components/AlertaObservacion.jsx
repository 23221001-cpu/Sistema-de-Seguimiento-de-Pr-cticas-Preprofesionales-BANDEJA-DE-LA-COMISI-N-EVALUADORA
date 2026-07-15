function AlertaObservacion({ expediente, onAbrirModalObservaciones, onAbrirModalCorreccion }) {
  return (
    <section className="alerta" aria-labelledby="alerta-titulo">
      <div className="alerta__contenido">
        <h2 id="alerta-titulo" className="alerta__titulo">{expediente.alerta.titulo}</h2>
        <p className="alerta__texto">{expediente.alerta.mensaje}</p>
        <div className="alerta__fecha">Fecha límite de subsanación: {expediente.alerta.fechaLimite}</div>
        <div className="alerta__acciones">
          <button type="button" className="boton-primario" onClick={onAbrirModalObservaciones}>
            Ver observaciones
          </button>
          <button type="button" className="boton-secundario" onClick={onAbrirModalCorreccion}>
            Subir corrección
          </button>
        </div>
      </div>
      <div className="alerta__contador" aria-label="Días hábiles restantes">
        <div className="alerta__texto">Días hábiles restantes</div>
        <div className="alerta__numero">{Math.min(expediente.alerta.diasHabiles, 5)}</div>
      </div>
    </section>
  );
}

export default AlertaObservacion;
