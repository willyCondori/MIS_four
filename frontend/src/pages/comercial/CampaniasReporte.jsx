import { useEffect, useState } from "react";
import { getCampaniasReporte } from "../../services/comercialService";

const CampaniasReporte = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getCampaniasReporte();
    setData(Array.isArray(res.data) ? res.data : []);
  };

  return (
    // Aplicamos el contenedor principal
    <div className="comercial-container">
      <h1 className="comercial-title text-cyan-300">
        Reporte de Campañas vs Ventas
      </h1>

      <div className="comercial-card comercial-table-container">
        <table className="comercial-table">
          <thead>
            <tr>
              <th>Campaña</th>
              <th>Objetivo</th>
              <th>Ventas</th>
              <th>Diferencia</th>
              <th>Estado</th>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CampaniasReporte;