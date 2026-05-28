import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getExportaciones,
  deleteExportacion,
} from "../../../services/logisticaService";

import ExportacionList from "./ExportacionList";

const ExportacionesPage = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const loadData = async () => {
    const res = await getExportaciones();
    setData(res.data.results);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="exp-page">
      
      <h2>Exportaciones</h2>

      {/* BOTÓN CREAR */}
      <button
        onClick={() => navigate("/logistica/exportaciones/crear")}
        className="btn-create"  
      >
        + Nueva Exportación
      </button>

      <ExportacionList
        data={data}
        onDelete={async (id) => {
          await deleteExportacion(id);
          loadData();
        }}
        onEdit={(id) => {
          navigate(`/logistica/exportaciones/editar/${id}`);
        }}        
      />
    </div>
  );
};

export default ExportacionesPage;