import { useEffect, useState } from "react";
import { obtenerReporteTopProductos } from "../../services/iaServices";
import { getProductos } from "../../services/productosService";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const TopProductos = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const res = await obtenerReporteTopProductos();
      const productosInfo = await getProductos();

      const datosCompletos = res.data.map(venta => {
        const info = productosInfo.data.results.find(p => Number(p.id) === Number(venta.producto_id));
        return {
          ...venta,
          nombre: info ? info.nombre : "Desconocido",
          valor: Number(venta.ventas_estimadas)
        };
      });

      setProductos(datosCompletos);
    } catch (error) {
      console.error("Error cargando datos:", error);
    }
  };

  return (
    <div className="top-card">
      <h2 className="top-title">Top Productos IA</h2>

      {productos.length === 0 ? (
        <div className="top-empty">No hay datos disponibles aún</div>
      ) : (
        <>
          {/* TABLA DE DATOS */}
          <div className="overflow-x-auto mb-8">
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
                    <td>{producto.nombre}</td>
                    <td className="top-badge">{producto.valor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* GRÁFICO ESTADÍSTICO */}
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={productos} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <XAxis dataKey="nombre" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="valor" fill="#8884d8">
                  {productos.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#8884d8" : "#82ca9d"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default TopProductos;