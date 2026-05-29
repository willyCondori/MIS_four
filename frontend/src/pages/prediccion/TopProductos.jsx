import { useEffect, useState } from "react";
import { obtenerReporteTopProductos } from "../../services/iaServices";

const TopProductos = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const res = await obtenerReporteTopProductos();
      setProductos(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="top-card">

      <h2 className="top-title">
        Top Productos IA
      </h2>

      {productos.length === 0 ? (
        <div className="top-empty">
          No hay datos disponibles aún
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="top-table">

            <thead>
              <tr>
                <th>Producto</th>
                <th>Predicción</th>
              </tr>
            </thead>

            <tbody>
              {productos.map((producto, index) => (
                <tr key={index}>

                  <td>
                    {producto.producto}
                  </td>

                  <td className="top-badge">
                    {producto.prediccion}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
};

export default TopProductos;