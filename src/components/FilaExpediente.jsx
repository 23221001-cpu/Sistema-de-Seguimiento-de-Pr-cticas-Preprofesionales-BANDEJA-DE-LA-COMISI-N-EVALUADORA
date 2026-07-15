import EtiquetaEstado from './EtiquetaEstado';
import EtiquetaPrioridad from './EtiquetaPrioridad';
import { calcularDiasRestantes } from '../utils/prioridadExpediente';

function FilaExpediente({ expediente, onVerExpediente, onEmitirDictamen, onVerDictamen }) {
  const diasRestantes = calcularDiasRestantes(expediente.diasTranscurridos);
  const puedeDictaminar = expediente.estado === 'Pendiente';

  return (
    <tr className={`fila-expediente ${expediente.estado === 'Pendiente' ? 'fila-expediente--pendiente' : ''}`}>
      <td>
        <div className="tabla__codigo">{expediente.codigo}</div>
      </td>
      <td>{expediente.estudiante}</td>
      <td>{expediente.empresa}</td>
      <td>{expediente.fechaRecepcion}</td>
      <td>{expediente.diasTranscurridos} días</td>
      <td><EtiquetaEstado estado={expediente.estado} /></td>
      <td><EtiquetaPrioridad prioridad={expediente.prioridad} diasRestantes={diasRestantes} /></td>
      <td>
        <div className="tabla__acciones">
          {puedeDictaminar ? (
            <>
              <button type="button" className="boton-accion boton-accion--secundario" onClick={() => onVerExpediente(expediente)}>
                Ver expediente
              </button>
              <button type="button" className="boton-accion boton-accion--primario" onClick={() => onEmitirDictamen(expediente)}>
                Emitir dictamen
              </button>
            </>
          ) : (
            <button type="button" className="boton-accion boton-accion--secundario" onClick={() => onVerDictamen(expediente)}>
              Ver dictamen
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

export default FilaExpediente;
