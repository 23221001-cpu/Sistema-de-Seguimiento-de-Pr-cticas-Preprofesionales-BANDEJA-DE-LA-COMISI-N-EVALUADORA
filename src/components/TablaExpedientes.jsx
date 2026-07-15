import FilaExpediente from './FilaExpediente';

function TablaExpedientes({ expedientes, onVerExpediente, onEmitirDictamen, onVerDictamen }) {
  return (
    <div className="tabla-contenedor">
      <table className="tabla-expedientes">
        <thead>
          <tr>
            <th scope="col">Expediente</th>
            <th scope="col">Estudiante</th>
            <th scope="col">Empresa</th>
            <th scope="col">Fecha de recepción</th>
            <th scope="col">Días transcurridos</th>
            <th scope="col">Estado</th>
            <th scope="col">Prioridad</th>
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {expedientes.map((expediente) => (
            <FilaExpediente
              key={expediente.id}
              expediente={expediente}
              onVerExpediente={onVerExpediente}
              onEmitirDictamen={onEmitirDictamen}
              onVerDictamen={onVerDictamen}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaExpedientes;
