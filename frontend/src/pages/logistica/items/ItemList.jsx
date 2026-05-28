const ItemList = ({ data, onEdit, onDelete }) => {
  return (
    <table className="item-table">
      <thead>
        <tr>
          <th>Línea</th>
          <th>Cantidad</th>
          <th>Unidad</th>
          <th>Precio USD</th>
          <th>Descuento %</th>
          <th>Exportación</th>
          <th>Producto</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td>{item.numero_linea}</td>
            <td>{item.cantidad}</td>
            <td>{item.unidad_medida}</td>
            <td>{item.precio_unitario_usd}</td>
            <td>{item.descuento_pct}</td>
            <td>{item.exportacion}</td>
            <td>{item.producto}</td>

            <td>
              <button onClick={() => onEdit?.(item.id)}>
                Editar
              </button>

              <button onClick={() => onDelete(item.id)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ItemList;