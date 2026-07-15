import { useEffect, useMemo, useState } from 'react';
import BarraLateral from '../components/BarraLateral';
import Encabezado from '../components/Encabezado';
import TarjetaExpediente from '../components/TarjetaExpediente';
import LineaTiempo from '../components/LineaTiempo';
import AlertaObservacion from '../components/AlertaObservacion';
import DetalleObservaciones from '../components/DetalleObservaciones';
import ModalObservaciones from '../components/ModalObservaciones';
import ModalCorreccion from '../components/ModalCorreccion';
import MensajeNotificacion from '../components/MensajeNotificacion';
import { expedienteMock } from '../data/expedienteMock';
import { descargarTexto } from '../utils/descarga';
import { validarArchivo } from '../utils/validaciones';

function PantallaEstudiante() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [modalObservacionesAbierto, setModalObservacionesAbierto] = useState(false);
  const [modalCorreccionAbierto, setModalCorreccionAbierto] = useState(false);
  const [archivoSeleccionado, setArchivoSeleccionado] = useState(null);
  const [errorArchivo, setErrorArchivo] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensajeExito, setMensajeExito] = useState('');

  const expediente = useMemo(() => expedienteMock, []);

  useEffect(() => {
    if (!modalObservacionesAbierto && !modalCorreccionAbierto) {
      return undefined;
    }

    const manejarTecla = (evento) => {
      if (evento.key === 'Escape') {
        setModalObservacionesAbierto(false);
        setModalCorreccionAbierto(false);
      }
    };

    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [modalObservacionesAbierto, modalCorreccionAbierto]);

  useEffect(() => {
    if (!mensajeExito) {
      return undefined;
    }

    const temporizador = window.setTimeout(() => setMensajeExito(''), 4000);
    return () => window.clearTimeout(temporizador);
  }, [mensajeExito]);

  const manejarSeleccionArchivo = (evento) => {
    const archivo = evento.target.files?.[0] ?? null;
    setArchivoSeleccionado(archivo);
    const mensajeError = validarArchivo(archivo);
    setErrorArchivo(mensajeError ?? '');
  };

  const manejarAbrirModalCorreccion = () => {
    setModalCorreccionAbierto(true);
    setErrorArchivo('');
    setArchivoSeleccionado(null);
  };

  const manejarEnviarCorreccion = () => {
    const mensajeError = validarArchivo(archivoSeleccionado);
    if (mensajeError) {
      setErrorArchivo(mensajeError);
      return;
    }

    setCargando(true);
    window.setTimeout(() => {
      setCargando(false);
      setModalCorreccionAbierto(false);
      setArchivoSeleccionado(null);
      setErrorArchivo('');
      setMensajeExito('Documento enviado correctamente. La Comisión Evaluadora revisará la corrección.');
    }, 2000);
  };

  const manejarDescarga = () => {
    const contenido = expediente.observaciones.join('\n');
    descargarTexto(contenido, `observaciones_${expediente.codigo}.txt`);
  };

  return (
    <div className="app-shell">
      <BarraLateral
        menuAbierto={menuAbierto}
        onToggleMenu={() => setMenuAbierto((actual) => !actual)}
      />

      <main className="contenido-principal">
        <Encabezado
          titulo="Seguimiento de mi expediente"
          onToggleMenu={() => setMenuAbierto((actual) => !actual)}
        />

        <section className="contenido-pagina">
          <div className="visor-principal">
            <TarjetaExpediente expediente={expediente} />
            <LineaTiempo estados={expediente.estados} />
            <AlertaObservacion
              expediente={expediente}
              onAbrirModalObservaciones={() => setModalObservacionesAbierto(true)}
              onAbrirModalCorreccion={manejarAbrirModalCorreccion}
            />
            <DetalleObservaciones
              detalle={expediente.detalleObservaciones}
              onDescargar={manejarDescarga}
            />
          </div>
        </section>
      </main>

      <ModalObservaciones
        abierto={modalObservacionesAbierto}
        onCerrar={() => setModalObservacionesAbierto(false)}
        expediente={expediente}
      />

      <ModalCorreccion
        abierto={modalCorreccionAbierto}
        onCerrar={() => setModalCorreccionAbierto(false)}
        archivoSeleccionado={archivoSeleccionado}
        errorArchivo={errorArchivo}
        cargando={cargando}
        onSeleccionArchivo={manejarSeleccionArchivo}
        onEnviar={manejarEnviarCorreccion}
      />

      <MensajeNotificacion mensaje={mensajeExito} />
    </div>
  );
}

export default PantallaEstudiante;
