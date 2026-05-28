import { useEffect, useState } from "react";

import {
  getEmpresasInactivas,
  restaurarEmpresa,
} from "../../services/empresasService";

const EmpresasInactivas = () => {
  const [empresas, setEmpresas] = useState([]);

  const cargarEmpresas = () => {
    getEmpresasInactivas()
      .then((res) => {
        const data = res.data;
        const lista = data?.results ?? data ?? [];
        setEmpresas(Array.isArray(lista) ? lista : []);
      })
      .catch((err) => {
        console.error(err);
        setEmpresas([]);
      });
  };

  useEffect(() => {
    cargarEmpresas();
  }, []);

  const handleRestaurar = async (id) => {
    try {
      await restaurarEmpresa(id);
      cargarEmpresas();
    } catch (error) {
      console.error(error);
      alert("Error restaurando");
    }
  };

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">GESTIÓN</p>
          <h2 className="table-title">Empresas Inactivas</h2>
        </div>
      </div>

      {/* TABLE */}
      <div className="aduanas-table-container">
        <table className="aduanas-table">

          <thead>
            <tr>
              <th>Empresa</th>
              <th>RUC / NIT</th>
              <th>Email</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>

          <tbody>
            {empresas.map((e) => (
              <tr key={e.id}>

                <td className="desc-cell">
                  {e.razon_social}
                </td>

                <td>
                  {e.ruc_nit}
                </td>

                <td>
                  {e.email}
                </td>

                <td>
                  <span className="status-badge inactive">
                    Inactiva
                  </span>
                </td>

                {/* ACCIÓN */}
                <td>
                  <div className="table-actions">

                    <button
                      className="table-btn"
                      onClick={() => handleRestaurar(e.id)}
                      title="Restaurar empresa"
                    >
                      ♻️
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default EmpresasInactivas;