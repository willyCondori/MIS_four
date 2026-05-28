import { useEffect, useState } from "react";
import { getAranceles } from "../../../services/aduanasService";
import { useNavigate } from "react-router-dom";

const Aranceles = () => {
  const [aranceles, setAranceles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchAranceles = async () => {
      try {
        const res = await getAranceles();

        // 🔥 FIX: evitar crash si no existe results
        setAranceles(res?.data?.results ?? []);
      } catch (err) {
        console.error(err);
        setError("Error al cargar aranceles");
      } finally {
        setLoading(false);
      }
    };

    fetchAranceles();
  }, []);

  const filteredAranceles = aranceles.filter((item) =>
    item?.descripcion_partida?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <div className="aduanas-loading">Cargando aranceles...</div>;
  }

  if (error) {
    return <div className="aduanas-error">{error}</div>;
  }

  return (
    <div className="aduanas-wrapper">

      {/* HEADER */}
      <div className="aduanas-header">
        <div>
          <p className="aduanas-eyebrow">SISTEMA ADUANERO</p>
          <h1 className="aduanas-page-title">ARANCELES</h1>
          <p className="aduanas-subtitle">
            Gestión de partidas arancelarias, IVA de importación y vigencias.
          </p>
        </div>

        {/* 🔥 CREAR */}
        <button
          className="aduanas-add-btn"
          onClick={() => navigate("/aduanas/aranceles/crear")}
        >
          <i className="ti ti-plus" /> Nuevo Registro
        </button>
      </div>

      {/* STATS */}
      <div className="aduanas-stats">
        <div className="aduanas-stat-card">
          <span className="stat-number">{filteredAranceles.length}</span>
          <span className="stat-label">Registros</span>
        </div>
      </div>

      {/* TABLE */}
      <div className="aduanas-table-card">

        <div className="aduanas-table-top">
          <h2 className="table-title">Lista de Aranceles</h2>

          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table className="aduanas-table">
          <thead>
            <tr>
              <th>HS CODE</th>
              <th>DESCRIPCIÓN</th>
              <th>IVA</th>
              <th>ESTADO</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {filteredAranceles.map((item) => (
              <tr key={item.id}>
                <td>{item.codigo_hs}</td>
                <td>{item.descripcion_partida}</td>
                <td>{item.iva_importacion}%</td>
                <td>
                  {item.activo ? "Activo" : "Inactivo"}
                </td>

                <td>
                  <button
                    className="table-btn"
                    onClick={() =>
                      navigate(`/aduanas/aranceles/editar/${item.id}`)
                    }
                  >
                    Editar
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

export default Aranceles;