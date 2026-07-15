function MensajeNotificacion({ mensaje }) {
  if (!mensaje) {
    return null;
  }

  return <div className="notificacion">{mensaje}</div>;
}

export default MensajeNotificacion;
