import { useEffect, useState } from "react";
import { getCampaniasReporte } from "../../services/comercialService";
import { useNavigate } from "react-router-dom";

const CampaniasReporte = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);
  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await getCampaniasReporte();
    setData(Array.isArray(res.data) ? res.data : []);
  };

  return (
    // Aplicamos el contenedor principal
    <div className="aduanas-table-card">
      <div className="aduanas-table-top">
        <div>
          <h2 className="table-title">Reporte Campañas</h2>
        </div>
      </div>

      <div className="comercial-card comercial-table-container">
        <table className="aduanas-table">
          <thead>
            <tr>
              <th>Campaña</th>
              <th>Objetivo</th>
              <th>Ventas</th>
              <th>Diferencia</th>
              <th>Estado</th>
              <th>Detalles</th>
            </tr>
          </thead>

          <tbody>
            {data.map((c) => (
              <tr key={c.id}>
                <td>{c.nombre}</td>
                <td>${c.objetivo_ventas?.toLocaleString()}</td>
                <td>${c.ventas_reales?.toLocaleString() || 0}</td>
                <td className={c.cumplido ? "text-green-400" : "text-red-400"}>
                  ${c.diferencia?.toLocaleString() || 0}
                </td>
                <td>
                  {c.cumplido ? (
                    <span className="comercial-badge">✔ Cumplida</span>
                  ) : (
                    <span className="comercial-badge !bg-red-500/10 !text-red-400">
                      ✘ No cumplida
                    </span>
                  )}
                </td>
                <td>
                  <button
                    className="btn-primary"
                    onClick={() => navigate(`/comercial/campanias/${c.id}/estadisticas/`)}
                  >
                    Ver Estadísticas
                  </button>
              </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CampaniasReporte;