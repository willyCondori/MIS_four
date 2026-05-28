import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getExportaciones,
  deleteExportacion,
} from "../../../services/logisticaService";

import ExportacionList from "./ExportacionList";

const ExportacionesPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getExportaciones();
      setData(res.data.results || []);
    } catch (error) {
      console.error(error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    const confirm = window.confirm("¿Eliminar exportación?");
    if (!confirm) return;

    try {
      await deleteExportacion(id);
      loadData();
    } catch (error) {
      console.error(error);
      alert("Error eliminando exportación");
    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando exportaciones...
      </div>
    );
  }

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">

        <div>
          <p className="table-mini-label">LOGÍSTICA</p>
          <h2 className="table-title">Exportaciones</h2>
        </div>

        <button
          className="aduanas-add-btn"
          onClick={() => navigate("/logistica/exportaciones/crear")}
        >
          + Nueva Exportación
        </button>

      </div>

      {/* LISTA */}
      <ExportacionList
        data={data}
        onDelete={handleDelete}
        onEdit={(id) =>
          navigate(`/logistica/exportaciones/editar/${id}`)
        }
      />

    </div>
  );
};

export default ExportacionesPage;