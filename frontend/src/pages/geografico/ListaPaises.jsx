import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getPaises,
  deletePais,
} from "../../services/geograficoService";

const ListaPaises = () => {
  const [paises, setPaises] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const cargarPaises = () => {
    setLoading(true);

    getPaises()
      .then((res) => {
        const data = res.data;
        const lista = data?.results ?? data ?? [];

        setPaises(Array.isArray(lista) ? lista : []);
      })
      .catch((err) => {
        console.error(err);
        setPaises([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    cargarPaises();
  }, []);

  const handleDelete = async (id) => {
    const confirmar = window.confirm("¿Desactivar país?");
    if (!confirmar) return;

    try {
      await deletePais(id);
      cargarPaises();
    } catch (error) {
      console.error(error);
      alert("Error eliminando");
    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando países...
      </div>
    );
  }

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">

        <div>
          <p className="table-mini-label">GEOGRÁFICO</p>
          <h2 className="table-title">Países Registrados</h2>
        </div>

        <button
          className="aduanas-add-btn"
          onClick={() => navigate("/geografico/crear")}
        >
          + Crear País
        </button>

      </div>

      {/* GRID CON ESTILO ERP (no cards sueltas) */}
      <div className="aduanas-table-container">

        <table className="aduanas-table">

          <thead>
            <tr>
              <th>Nombre</th>
              <th>ISO2</th>
              <th>ISO3</th>
              <th>Región</th>
              <th>Moneda</th>
              <th>Idioma</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {paises.map((p) => (
              <tr key={p.id}>

                <td>{p.nombre}</td>

                <td className="hs-code">{p.codigo_iso2}</td>

                <td>{p.codigo_iso3}</td>

                <td>{p.region}</td>

                <td>{p.moneda_nombre}</td>

                <td>{p.idioma_oficial}</td>

                <td>
                  <div className="table-actions">

                    <button
                      className="table-btn"
                      onClick={() =>
                        navigate(`/geografico/editar/${p.id}`)
                      }
                    >
                      ✏️
                    </button>

                    <button
                      className="table-btn"
                      onClick={() => handleDelete(p.id)}
                    >
                      🗑️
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

export default ListaPaises;