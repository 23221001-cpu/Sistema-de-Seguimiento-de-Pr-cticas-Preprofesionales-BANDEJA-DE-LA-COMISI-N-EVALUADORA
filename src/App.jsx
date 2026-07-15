import { useState } from 'react';
import PantallaEstudiante from './views/PantallaEstudiante';
import BandejaComision from './views/BandejaComision';
import './App.css';

function App() {
  const [vistaActual, setVistaActual] = useState('comision');

  return (
    <>
      <div className="selector-vistas" role="navigation" aria-label="Selector de pantallas">
        <button
          type="button"
          className={`selector-vistas__boton ${vistaActual === 'estudiante' ? 'selector-vistas__boton--activo' : ''}`}
          onClick={() => setVistaActual('estudiante')}
        >
          Pantalla del Estudiante
        </button>
        <button
          type="button"
          className={`selector-vistas__boton ${vistaActual === 'comision' ? 'selector-vistas__boton--activo' : ''}`}
          onClick={() => setVistaActual('comision')}
        >
          Comisión Evaluadora
        </button>
      </div>

      {vistaActual === 'estudiante' ? <PantallaEstudiante /> : <BandejaComision />}
    </>
  );
}

export default App;
