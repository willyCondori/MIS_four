import { useEffect, useState } from "react";
import { getCampanias } from "../../services/comercialService";

export default function Campanias() {
  const [campanias, setCampanias] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await getCampanias();
    setCampanias(res.data);
  };

  return (
    <div className="aduanas-table-card">
      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <h2 className="table-title">Campañas</h2>
        </div>
      </div>

      <table className="aduanas-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Objetivo</th>
            <th>Presupuesto</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th>Estado</th>
            <th>Ventas</th>
            <th>Conversión</th>
          </tr>
        </thead>

        <tbody>
          {campanias.map((c) => (
            <tr key={c.id}>
              <td>{c.nombre}</td>
              <td>${c.objetivo_ventas}</td>
              <td>${c.presupuesto}</td>
              <td>{c.fecha_inicio}</td>
              <td>{c.fecha_fin}</td>
              <td>{c.estado}</td>
              <td>${c.ventas_generadas}</td>
              <td>{c.conversion_rate}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}