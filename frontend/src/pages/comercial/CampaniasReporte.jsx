import { useEffect, useState } from "react";
import { getCampaniasReporte  } from "../../services/comercialService";

const CampaniasReporte = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getCampaniasReporte ();
    setData(Array.isArray(res.data) ? res.data : []);
  };

  return (
    <div className="p-6 text-white">
      <h1 className="text-2xl font-bold mb-4 text-cyan-300">
        Reporte de Campañas vs Ventas
      </h1>

      <table className="w-full border border-gray-700">
        <thead>
          <tr className="bg-gray-800">
            <th>Campaña</th>
            <th>Objetivo</th>
            <th>Ventas</th>
            <th>Diferencia</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          {data.map((c) => (
            <tr
              key={c.id}
              className="border-t border-gray-700 text-center"
            >
              <td>{c.nombre}</td>
              <td>${c.objetivo_ventas}</td>
              <td>${c.ventas_reales || 0}</td>
              <td className={c.cumplido ? "text-green-400" : "text-red-400"}>
                ${c.diferencia || 0}
              </td>
              <td>
                {c.cumplido ? (
                  <span className="text-green-400">✔ Cumplida</span>
                ) : (
                  <span className="text-red-400">✘ No cumplida</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CampaniasReporte;