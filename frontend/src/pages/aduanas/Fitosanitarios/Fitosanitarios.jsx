import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getFitosanitarios } from "../../../services/aduanasService";

const Fitosanitarios = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getFitosanitarios();
        setData(res.data.results);
      } catch (err) {
        setError("Error al cargar fitosanitarios");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <div className="aduanas-loading">
        Cargando regulaciones fitosanitarias...
      </div>
    );

  if (error) return <div className="aduanas-error">{error}</div>;

  return (
    <div className="aduanas-table-card">

      {/* TOP BAR */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">REGULACIONES</p>
          <h2 className="table-title">Fitosanitarias</h2>
        </div>

        {/* BOTÓN CREAR */}
        <button
          className="aduanas-add-btn"
          onClick={() =>
            navigate("/dashboard/fitosanitarios/create")
          }
        >
          + Crear
        </button>
      </div>

      {/* TABLE */}
      <div className="aduanas-table-container">
        <table className="aduanas-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Descripción</th>
              <th>HS Code</th>
              <th>Producto</th>
              <th>Días</th>
              <th>Costo USD</th>
              <th>Estado</th>
              <th>Actualización</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.tipo_regulacion}</td>

                <td className="desc-cell">
                  {item.descripcion}
                </td>

                <td className="hs-code">
                  {item.codigo_hs || "N/A"}
                </td>

                <td>
                  {item.descripcion_producto || "N/A"}
                </td>

                <td>{item.plazo_tramite_dias}</td>

                <td>
                  {item.costo_estimado_usd
                    ? `$${item.costo_estimado_usd}`
                    : "N/A"}
                </td>

                <td>
                  <span
                    className={`status-badge ${
                      item.activo ? "active" : "inactive"
                    }`}
                  >
                    {item.activo ? "Activo" : "Inactivo"}
                  </span>
                </td>

                <td className="date-cell">
                  {item.fecha_actualizacion?.split("T")[0]}
                </td>

                {/* ACCIONES */}
                <td>
                  <div className="table-actions">

                    {/* EDITAR */}
                    <button
                      className="table-btn"
                      onClick={() =>
                        navigate(
                          `/dashboard/fitosanitarios/edit/${item.id}`
                        )
                      }
                      title="Editar"
                    >
                      ✏️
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

export default Fitosanitarios;