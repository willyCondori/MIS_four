import { useEffect, useState } from "react";
import { getReporteVentasPais } from "../../services/comercialService";

export default function ReporteVentasPais() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await getReporteVentasPais();
      setData(res.data || []);

    } catch (err) {
      console.error("Error reporte", err);
      setError("Error al cargar el reporte");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando ventas por país...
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
          <h2 className="table-title">Ventas por País</h2>
        </div>
      </div>

      {/* TABLE */}
      <div className="aduanas-table-container">

        <table className="aduanas-table">

          <thead>
            <tr>
              <th>País</th>
              <th>Total Vendido (USD)</th>
            </tr>
          </thead>

          <tbody>
            {data.map((p, index) => (
              <tr key={p.id || index}>

                <td>
                  {p.nombre}
                </td>

                <td className="hs-code">
                  ${Number(p.total_vendido || 0).toFixed(2)}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}