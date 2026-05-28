import { useEffect, useState } from "react";
import { getAgentes } from "../../services/distribuidoresService";

const Agentes = () => {
  const [agentes, setAgentes] = useState([]);

  useEffect(() => {
    getAgentes()
      .then((res) => {
        const data = res.data;
        const lista = Array.isArray(data) ? data : data?.results ?? [];
        setAgentes(lista);
      })
      .catch((err) => {
        console.error("Error agentes:", err);
        setAgentes([]);
      });
  }, []);

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">DISTRIBUIDORES</p>
          <h2 className="table-title">Agentes</h2>
        </div>
      </div>

      {/* TABLE */}
      <div className="aduanas-table-container">
        <table className="aduanas-table">

          <thead>
            <tr>
              <th>Agente</th>
              <th>Razón Social</th>
              <th>Ciudad</th>
              <th>Canal</th>
              <th>Contacto</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>
            {agentes.map((a) => (
              <tr key={a.id}>

                <td className="desc-cell">
                  {a.nombre_comercial}
                </td>

                <td>
                  {a.razon_social}
                </td>

                <td>
                  {a.ciudad}
                </td>

                <td>
                  {a.canal}
                </td>

                <td>
                  {a.contacto_nombre}
                </td>

                <td>
                  {a.contacto_email}
                </td>

                <td>
                  {a.contacto_telefono}
                </td>

                <td>
                  <span
                    className={`status-badge ${
                      a.activo ? "active" : "inactive"
                    }`}
                  >
                    {a.activo ? "Activo" : "Inactivo"}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default Agentes;