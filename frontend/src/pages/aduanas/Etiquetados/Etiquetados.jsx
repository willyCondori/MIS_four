import { useEffect, useState } from "react";
import { getEtiquetados } from "../../../services/aduanasService";
import { useNavigate } from "react-router-dom";

const Etiquetados = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      const res = await getEtiquetados();
      setData(res?.data?.results ?? []);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return <div className="aduanas-loading">Cargando...</div>;

  return (
    <div className="aduanas-wrapper">

      {/* HEADER */}
      <div className="aduanas-header">
        <div>
          <p className="aduanas-eyebrow">SISTEMA ADUANERO</p>
          <h1 className="aduanas-page-title">ETIQUETADOS</h1>
          <p className="aduanas-subtitle">
            Normativas de etiquetado de productos.
          </p>
        </div>

        <button
          className="aduanas-add-btn"
          onClick={() => navigate("/aduanas/etiquetados/crear")}
        >
          <i className="ti ti-plus" /> Nuevo Registro
        </button>
      </div>

      {/* TABLE */}
      <div className="aduanas-table-card">

        <div className="aduanas-table-top">
          <h2 className="table-title">Lista de Etiquetados</h2>
        </div>

        <div className="aduanas-table-container">
          <table className="aduanas-table">
            <thead>
              <tr>
                <th>IDIOMAS</th>
                <th>ING</th>
                <th>LOTE</th>
                <th>VENCE</th>
                <th>NUTRICIONAL</th>
                <th>SANITARIO</th>
                <th>BARCODE</th>
                <th>NORMA</th>
                <th>ACTIVO</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{item.idiomas_requeridos?.join(", ")}</td>
                  <td>{item.campos_obligatorios?.ingredientes ? "Sí" : "No"}</td>
                  <td>{item.campos_obligatorios?.lote ? "Sí" : "No"}</td>
                  <td>{item.requiere_fecha_vencimiento ? "Sí" : "No"}</td>
                  <td>{item.requiere_tabla_nutricional ? "Sí" : "No"}</td>
                  <td>{item.requiere_registro_sanitario ? "Sí" : "No"}</td>
                  <td>{item.requiere_codigo_barras ? "Sí" : "No"}</td>
                  <td>{item.norma_vigente}</td>
                  <td>{item.activo ? "Sí" : "No"}</td>

                  <td>
                    <button
                      className="table-btn"
                      onClick={() =>
                        navigate(`/aduanas/etiquetados/editar/${item.id}`)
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
    </div>
  );
};

export default Etiquetados;