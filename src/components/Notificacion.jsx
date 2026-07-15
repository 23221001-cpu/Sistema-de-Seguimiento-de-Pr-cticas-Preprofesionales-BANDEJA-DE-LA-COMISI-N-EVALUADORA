function Notificacion({ mensaje }) {
  if (!mensaje) {
    return null;
  }

  return (
    <div className="notificacion" role="status" aria-live="polite">
      {mensaje}
    </div>
  );
}

export default Notificacion;
