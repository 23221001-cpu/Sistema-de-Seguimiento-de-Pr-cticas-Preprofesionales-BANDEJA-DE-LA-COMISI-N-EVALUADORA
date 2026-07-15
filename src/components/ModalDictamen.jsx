import { useEffect, useMemo, useRef, useState } from 'react';
import SpinnerCarga from './SpinnerCarga';
import { validarFormularioDictamen } from '../utils/validacionesDictamen';

function ModalDictamen({ abierto, expediente, onCerrar, onRegistrarDictamen }) {
  const [resultado, setResultado] = useState('');
  const [nota, setNota] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const primerCampoRef = useRef(null);

  useEffect(() => {
    if (!abierto) {
      setResultado('');
      setNota('');
      setObservaciones('');
      setErrores({});
      setCargando(false);
      return;
    }

    window.setTimeout(() => primerCampoRef.current?.focus(), 80);
  }, [abierto]);

  useEffect(() => {
    if (!abierto) {
      return undefined;
    }

    const manejarTecla = (evento) => {
      if (evento.key === 'Escape') {
        onCerrar();
      }
    };

    document.addEventListener('keydown', manejarTecla);
    return () => document.removeEventListener('keydown', manejarTecla);
  }, [abierto, onCerrar]);

  const caracteres = useMemo(() => observaciones.trim().length, [observaciones]);

  if (!abierto || !expediente) {
    return null;
  }

  const manejarCancelar = () => {
    setResultado('');
    setNota('');
    setObservaciones('');
    setErrores({});
    setCargando(false);
    onCerrar();
  };

  const manejarRegistrar = () => {
    const validacion = validarFormularioDictamen({ resultado, nota, observaciones });
    if (validacion.error) {
      setErrores({ [validacion.campo]: validacion.error });
      if (validacion.campo === 'nota') {
        primerCampoRef.current?.focus();
      } else if (validacion.campo === 'observaciones') {
        document.getElementById('observaciones-dictamen')?.focus();
      } else {
        document.getElementById('resultado-dictamen')?.focus();
      }
      return;
    }

    setCargando(true);
    window.setTimeout(() => {
      setCargando(false);
      onRegistrarDictamen({ expediente, resultado, nota, observaciones });
      manejarCancelar();
    }, 2000);
  };

  return (
    <div className="modal-superpuesto" role="dialog" aria-modal="true" aria-labelledby="modal-dictamen-titulo" onClick={manejarCancelar}>
      <div className="modal-contenido modal-contenido--dictamen" onClick={(evento) => evento.stopPropagation()}>
        <h2 id="modal-dictamen-titulo">Emitir dictamen rápido</h2>
        <div className="modal-contenido__resumen">
          <p><strong>Código:</strong> {expediente.codigo}</p>
          <p><strong>Estudiante:</strong> {expediente.estudiante}</p>
          <p><strong>Empresa:</strong> {expediente.empresa}</p>
          <p><strong>Días transcurridos:</strong> {expediente.diasTranscurridos}</p>
        </div>

        <fieldset className="fieldset-dictamen">
          <legend>Seleccione el resultado de la evaluación:</legend>
          <div className="opciones-resultado" role="radiogroup" aria-labelledby="modal-dictamen-titulo">
            <label className={`opcion-resultado ${resultado === 'Aprobado' ? 'opcion-resultado--seleccionada' : ''}`}>
              <input
                ref={primerCampoRef}
                type="radio"
                name="resultado"
                value="Aprobado"
                checked={resultado === 'Aprobado'}
                onChange={() => setResultado('Aprobado')}
              />
              <span>Aprobado</span>
            </label>
            <label className={`opcion-resultado ${resultado === 'Observado' ? 'opcion-resultado--seleccionada' : ''}`}>
              <input
                type="radio"
                name="resultado"
                value="Observado"
                checked={resultado === 'Observado'}
                onChange={() => setResultado('Observado')}
              />
              <span>Observado</span>
            </label>
          </div>
          {errores.resultado ? <p className="error-texto">{errores.resultado}</p> : null}
        </fieldset>

        {resultado === 'Aprobado' ? (
          <div className="campo-formulario">
            <label htmlFor="nota-final">Nota final</label>
            <input
              id="nota-final"
              type="number"
              min="0"
              max="20"
              value={nota}
              onChange={(evento) => setNota(evento.target.value)}
              placeholder="Ingrese una nota"
            />
            {errores.nota ? <p className="error-texto">{errores.nota}</p> : null}
            <label className="campo-formulario__comentario" htmlFor="comentario-aprobacion">Comentario de aprobación</label>
            <textarea
              id="comentario-aprobacion"
              value={observaciones}
              onChange={(evento) => setObservaciones(evento.target.value)}
              placeholder="Ingrese un comentario para el estudiante..."
              rows="3"
            />
          </div>
        ) : null}

        {resultado === 'Observado' ? (
          <div className="campo-formulario">
            <label htmlFor="observaciones-dictamen">Correcciones requeridas</label>
            <textarea
              id="observaciones-dictamen"
              value={observaciones}
              onChange={(evento) => setObservaciones(evento.target.value)}
              placeholder="Detalle claramente las observaciones y correcciones que debe realizar el estudiante..."
              rows="6"
            />
            <div className="contador-caracteres" aria-live="polite">
              {caracteres}/1000 caracteres
            </div>
            {errores.observaciones ? <p className="error-texto">{errores.observaciones}</p> : null}
          </div>
        ) : null}

        <div className="modal-acciones">
          <button type="button" className="boton-secundario" onClick={manejarCancelar} disabled={cargando}>
            Cancelar
          </button>
          <button type="button" className="boton-primario" onClick={manejarRegistrar} disabled={cargando}>
            {cargando ? <SpinnerCarga texto="Registrando..." /> : 'Registrar dictamen'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalDictamen;
