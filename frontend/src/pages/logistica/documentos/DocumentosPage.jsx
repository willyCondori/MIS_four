import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getDocumentos,
  deleteDocumento,
} from "../../../services/logisticaService";

import DocumentoList from "./DocumentoList";

const DocumentosPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const res = await getDocumentos();
      setData(res.data.results || []);
    } catch (error) {
      console.error(error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    const confirm = window.confirm("¿Eliminar documento?");
    if (!confirm) return;

    try {
      await deleteDocumento(id);
      load();
    } catch (error) {
      console.error(error);
      alert("Error eliminando documento");
    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando documentos...
      </div>
    );
  }

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">

        <div>
          <p className="table-mini-label">LOGÍSTICA</p>
          <h2 className="table-title">Documentos Aduaneros</h2>
        </div>

        <button
          className="aduanas-add-btn"
          onClick={() => navigate("/logistica/documentos/crear")}
        >
          + Nuevo Documento
        </button>

      </div>

      {/* LISTA */}
      <DocumentoList
        data={data}
        onDelete={handleDelete}
        onEdit={(id) =>
          navigate(`/logistica/documentos/editar/${id}`)
        }
      />

    </div>
  );
};

export default DocumentosPage;