const ExportacionList = ({ data, onEdit, onDelete }) => {
  return (
    <table className="exp-table">
      <thead>
        <tr>
          <th>N° Exportación</th>
          <th>Estado</th>
          <th>Incoterm</th>
          <th>Via</th>
          <th>FOB</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {data.map((exp) => (
          <tr key={exp.id}>
            <td>{exp.numero_exportacion}</td>
            <td>{exp.estado}</td>
            <td>{exp.incoterm}</td>
            <td>{exp.via_transporte}</td>
            <td>{exp.valor_fob_usd}</td>

            <td>
              <button onClick={() => onEdit?.(exp.id)}>Editar</button>
              <button onClick={() => onDelete(exp.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExportacionList;