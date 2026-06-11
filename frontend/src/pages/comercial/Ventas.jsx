import { useEffect, useState } from "react";
import { getVentas } from "../../services/comercialService";

export default function Ventas() {
  const [ventas, setVentas] = useState([]);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const fetchData = async (pageNumber) => {
    try {
      setLoading(true);

      const res = await getVentas(pageNumber);

      setVentas(res.data?.results || []);
      setCount(res.data?.count || 0);

    } catch (err) {
      console.error("Error cargando ventas", err);
      setError("Error al cargar ventas");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando ventas históricas...
      </div>
    );
  }

  if (error) {
    return (
      <div className="aduanas-error">
        {error}
      </div>
    );
  }

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">COMERCIAL</p>
          <h2 className="table-title">Ventas Históricas</h2>
        </div>
      </div>

      {/* TABLE */}
      <div className="aduanas-table-container">

        <table className="aduanas-table">

          <thead>
            <tr>
              <th>Producto</th>
              <th>Distribuidor</th>
              <th>Unidades</th>
              <th>Total USD</th>
              <th>Fecha</th>
            </tr>
          </thead>

          <tbody>
            {ventas.map((v) => (
              <tr key={v.id}>

                <td>
                  {v.producto_nombre}
                </td>

                <td>
                  {v.distribuidor_nombre}
                </td>

                <td>
                  {v.cantidad_unidades}
                </td>

                <td className="hs-code">
                  ${Number(v.total_venta_usd || 0).toFixed(2)}
                </td>

                <td className="date-cell">
                  {v.fecha_venta}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* PAGINACIÓN */}
      <div className="form-actions" style={{ justifyContent: "center", marginTop: "20px" }}>

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="form-btn"
          style={{ opacity: page === 1 ? 0.5 : 1 }}
        >
          Anterior
        </button>

        <span style={{ padding: "0 15px", color: "#8A8881" }}>
          Página {page}
        </span>

        <button
          disabled={ventas.length === 0}
          onClick={() => setPage(page + 1)}
          className="form-btn"
        >
          Siguiente
        </button>

      </div>

    </div>
  );
}