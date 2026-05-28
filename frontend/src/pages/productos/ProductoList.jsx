const ProductoList = ({ data, onEdit, onDelete }) => {
  return (
    <div className="aduanas-table-container">

      <table className="aduanas-table">

        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>HS</th>
            <th>Unidad</th>
            <th>Controlado</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {data.map((p) => (
            <tr key={p.id}>

              <td className="desc-cell">
                {p.codigo_interno}
              </td>

              <td>
                {p.nombre}
              </td>

              <td>
                {p.categoria}
              </td>

              <td>
                <span className="hs-code">
                  {p.codigo_hs}
                </span>
              </td>

              <td>
                {p.unidad_medida}
              </td>

              <td>
                {p.es_producto_controlado ? "Sí" : "No"}
              </td>

              {/* STATUS */}
              <td>
                <span
                  className={`status-badge ${
                    p.activo ? "active" : "inactive"
                  }`}
                >
                  {p.activo ? "Activo" : "Inactivo"}
                </span>
              </td>

              {/* ACTIONS */}
              <td>
                <div className="table-actions">

                  <button
                    className="table-btn"
                    onClick={() => onEdit(p.id)}
                    title="Editar"
                  >
                    ✏️
                  </button>

                  <button
                    className="table-btn"
                    onClick={() => onDelete(p.id)}
                    title="Eliminar"
                  >
                    🗑️
                  </button>

                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default ProductoList;