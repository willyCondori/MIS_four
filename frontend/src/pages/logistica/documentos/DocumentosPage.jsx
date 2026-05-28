import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getDocumentos,
  deleteDocumento,
} from "../../../services/logisticaService";
import DocumentoList from "./DocumentoList";

const DocumentosPage = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    const res = await getDocumentos();
    setData(res.data.results);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    await deleteDocumento(id);
    load();
  };

  return (
    <div className="doc-page">

      <h2>Documentos Aduaneros</h2>
      {/* BOTÓN CREAR */}
      <button
        onClick={() => navigate("/logistica/documentos/crear")}
        className="btn-create"
      >
        + Nuevo Documento
      </button>
      <DocumentoList
        data={data}
        onDelete={async (id) => {
          await deleteDocumento(id);
          load();
        }}
        onEdit={(id) => {
          navigate(`/logistica/documentos/editar/${id}`);
        }}    
      />

    </div>
  );
};

export default DocumentosPage;