import { useEffect, useMemo, useState } from 'react';
import BarraLateralComision from '../components/BarraLateralComision';
import EncabezadoComision from '../components/EncabezadoComision';
import TarjetasResumen from '../components/TarjetasResumen';
import FiltrosExpedientes from '../components/FiltrosExpedientes';
import TablaExpedientes from '../components/TablaExpedientes';
import ModalDictamen from '../components/ModalDictamen';
import ModalExpediente from '../components/ModalExpediente';
import ModalVerDictamen from '../components/ModalVerDictamen';
import Notificacion from '../components/Notificacion';
import Paginacion from '../components/Paginacion';
import { expedientesMock } from '../data/expedientesMock';
import { ordenarPorUrgencia, determinarPrioridad } from '../utils/prioridadExpediente';

const EXPEDIENTES_POR_PAGINA = 5;

function BandejaComision() {
  const [expedientes, setExpedientes] = useState(() => expedientesMock.map((expediente) => ({ ...expediente })));
  const [filtros, setFiltros] = useState({ busqueda: '', estado: 'Todos', dias: 'Todos' });
  const [expedienteActivo, setExpedienteActivo] = useState(null);
  const [modalDictamenAbierto, setModalDictamenAbierto] = useState(false);
  const [modalExpedienteAbierto, setModalExpedienteAbierto] = useState(false);
  const [modalVerDictamenAbierto, setModalVerDictamenAbierto] = useState(false);
  const [paginaActual, setPaginaActual] = useState(1);
  const [notificacion, setNotificacion] = useState('');

  useEffect(() => {
    if (!notificacion) {
      return undefined;
    }

    const temporizador = window.setTimeout(() => setNotificacion(''), 3500);
    return () => window.clearTimeout(temporizador);
  }, [notificacion]);

  useEffect(() => {
    if (!modalDictamenAbierto && !modalExpedienteAbierto && !modalVerDictamenAbierto) {
      return undefined;
    }

    const manejarTecla = (evento) => {
      if (evento.key === 'Escape') {
        setModalDictamenAbierto(false);
        setModalExpedienteAbierto(false);
        setModalVerDictamenAbierto(false);
      }
    };

    document.addEventListener('keydown', manejarTecla);
    return () => document.removeEventListener('keydown', manejarTecla);
  }, [modalDictamenAbierto, modalExpedienteAbierto, modalVerDictamenAbierto]);

  const expedientesOrdenados = useMemo(() => {
    const conPrioridad = expedientes.map((expediente) => ({
      ...expediente,
      prioridad: determinarPrioridad(expediente.diasTranscurridos, expediente.estado),
    }));
    return ordenarPorUrgencia(conPrioridad);
  }, [expedientes]);

  const expedientesFiltrados = useMemo(() => {
    const texto = filtros.busqueda.trim().toLowerCase();
    return expedientesOrdenados.filter((expediente) => {
      const coincideBusqueda = !texto || [expediente.codigo, expediente.estudiante, expediente.empresa].some((campo) => campo.toLowerCase().includes(texto));

      const coincideEstado = filtros.estado === 'Todos' || expediente.estado === filtros.estado || (filtros.estado === 'Próximo al límite' && expediente.diasTranscurridos >= 12 && expediente.estado === 'Pendiente');

      let coincideDias = true;
      if (filtros.dias === 'menos-5') {
        coincideDias = expediente.diasTranscurridos < 5;
      } else if (filtros.dias === '5-10') {
        coincideDias = expediente.diasTranscurridos >= 5 && expediente.diasTranscurridos <= 10;
      } else if (filtros.dias === 'mas-10') {
        coincideDias = expediente.diasTranscurridos > 10;
      }

      return coincideBusqueda && coincideEstado && coincideDias;
    });
  }, [expedientesOrdenados, filtros]);

  const totalPaginas = Math.max(1, Math.ceil(expedientesFiltrados.length / EXPEDIENTES_POR_PAGINA));
  const paginaInicio = (paginaActual - 1) * EXPEDIENTES_POR_PAGINA;
  const expedientesPagina = expedientesFiltrados.slice(paginaInicio, paginaInicio + EXPEDIENTES_POR_PAGINA);

  useEffect(() => {
    setPaginaActual(1);
  }, [filtros.busqueda, filtros.estado, filtros.dias]);

  const totales = useMemo(() => ({
    totalAsignados: expedientes.length,
    pendientes: expedientes.filter((expediente) => expediente.estado === 'Pendiente').length,
    proximosLimite: expedientes.filter((expediente) => expediente.estado === 'Pendiente' && expediente.diasTranscurridos >= 12).length,
    dictaminados: expedientes.filter((expediente) => expediente.estado !== 'Pendiente').length,
  }), [expedientes]);

  const abrirModalDictamen = (expediente) => {
    setExpedienteActivo(expediente);
    setModalDictamenAbierto(true);
  };

  const abrirModalExpediente = (expediente) => {
    setExpedienteActivo(expediente);
    setModalExpedienteAbierto(true);
  };

  const abrirModalVerDictamen = (expediente) => {
    setExpedienteActivo(expediente);
    setModalVerDictamenAbierto(true);
  };

  const manejarRegistrarDictamen = ({ expediente, resultado, nota, observaciones }) => {
    const actualizado = expedientes.map((item) => item.id === expediente.id ? {
      ...item,
      estado: resultado,
      prioridad: resultado === 'Aprobado' ? 'Finalizado' : 'Finalizado',
      nota: resultado === 'Aprobado' ? Number(nota) : null,
      observaciones: resultado === 'Observado' ? observaciones : '',
      fechaDictamen: new Date().toLocaleDateString('es-PE'),
      docenteEvaluador: 'Dra. Elena Gómez',
    } : item);

    setExpedientes(actualizado);
    setNotificacion(resultado === 'Aprobado' ? 'Dictamen aprobado registrado correctamente.' : 'Observaciones registradas correctamente. El estudiante será notificado.');
    setModalDictamenAbierto(false);
    setExpedienteActivo(null);
  };

  const manejarCambiarFiltro = (campo, valor) => {
    setFiltros((actual) => ({ ...actual, [campo]: valor }));
  };

  const limpiarFiltros = () => {
    setFiltros({ busqueda: '', estado: 'Todos', dias: 'Todos' });
  };

  return (
    <div className="app-shell app-shell--comision">
      <BarraLateralComision />

      <main className="contenido-principal contenido-principal--comision">
        <EncabezadoComision />

        <section className="contenido-pagina contenido-pagina--comision">
          <TarjetasResumen totales={totales} />
          <div className="panel-comision">
            <FiltrosExpedientes filtros={filtros} onCambiarFiltro={manejarCambiarFiltro} onLimpiarFiltros={limpiarFiltros} />

            <TablaExpedientes
              expedientes={expedientesPagina}
              onVerExpediente={abrirModalExpediente}
              onEmitirDictamen={abrirModalDictamen}
              onVerDictamen={abrirModalVerDictamen}
            />

            <Paginacion
              paginaActual={paginaActual}
              totalPaginas={totalPaginas}
              onAnterior={() => setPaginaActual((actual) => Math.max(1, actual - 1))}
              onSiguiente={() => setPaginaActual((actual) => Math.min(totalPaginas, actual + 1))}
            />
          </div>
        </section>
      </main>

      <ModalDictamen
        abierto={modalDictamenAbierto}
        expediente={expedienteActivo}
        onCerrar={() => {
          setModalDictamenAbierto(false);
          setExpedienteActivo(null);
        }}
        onRegistrarDictamen={manejarRegistrarDictamen}
      />

      <ModalExpediente
        abierto={modalExpedienteAbierto}
        expediente={expedienteActivo}
        onCerrar={() => {
          setModalExpedienteAbierto(false);
          setExpedienteActivo(null);
        }}
      />

      <ModalVerDictamen
        abierto={modalVerDictamenAbierto}
        expediente={expedienteActivo}
        onCerrar={() => {
          setModalVerDictamenAbierto(false);
          setExpedienteActivo(null);
        }}
      />

      <Notificacion mensaje={notificacion} />
    </div>
  );
}

export default BandejaComision;
