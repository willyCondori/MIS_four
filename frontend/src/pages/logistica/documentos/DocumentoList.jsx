const DocumentoList = ({ data, onEdit, onDelete }) => {
  return (
    <table className="doc-table">
      <thead>
        <tr>
          <th>Tipo</th>
          <th>Número</th>
          <th>Estado</th>
          <th>Exportación</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {data.map((doc) => (
          <tr key={doc.id}>
            <td>{doc.tipo_documento}</td>
            <td>{doc.numero_documento}</td>
            <td>{doc.estado}</td>
            <td>{doc.exportacion}</td>

            <td>
              <button onClick={() => onEdit(doc.id)}>Editar</button>
              <button onClick={() => onDelete(doc.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DocumentoList;