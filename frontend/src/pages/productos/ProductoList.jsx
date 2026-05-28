const ProductoList = ({ data, onEdit, onDelete }) => {
  return (
    <table className="prod-table">
      <thead>
        <tr>
          <th>Código</th>
          <th>Nombre</th>
          <th>Categoría</th>
          <th>HS</th>
          <th>Unidad</th>
          <th>Controlado</th>
          <th>Activo</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {data.map((p) => (
          <tr key={p.id}>
            <td>{p.codigo_interno}</td>
            <td>{p.nombre}</td>
            <td>{p.categoria}</td>
            <td>{p.codigo_hs}</td>
            <td>{p.unidad_medida}</td>
            <td>{p.es_producto_controlado ? "Sí" : "No"}</td>
            <td>{p.activo ? "Activo" : "Inactivo"}</td>

            <td>
              <button onClick={() => onEdit(p.id)}>Editar</button>
              <button onClick={() => onDelete(p.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductoList;