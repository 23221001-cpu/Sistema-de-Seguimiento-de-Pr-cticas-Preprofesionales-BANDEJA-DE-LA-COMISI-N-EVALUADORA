function SpinnerCarga({ texto = 'Cargando...' }) {
  return (
    <span className="spinner" role="status" aria-live="polite">
      <span className="spinner__circulo" aria-hidden="true"></span>
      {texto}
    </span>
  );
}

export default SpinnerCarga;
