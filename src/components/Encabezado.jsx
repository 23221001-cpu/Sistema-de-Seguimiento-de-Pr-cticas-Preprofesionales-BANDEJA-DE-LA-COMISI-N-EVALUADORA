function Encabezado({ titulo, onToggleMenu }) {
  return (
    <header className="encabezado">
      <h1 className="encabezado__titulo">{titulo}</h1>
      <button type="button" className="encabezado__boton-menu" aria-label="Abrir menú" onClick={onToggleMenu}>
        ☰
      </button>
    </header>
  );
}

export default Encabezado;
