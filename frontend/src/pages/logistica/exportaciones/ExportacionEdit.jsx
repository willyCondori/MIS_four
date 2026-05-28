import { useEffect, useState } from "react";
import {
  getExportacion,
  updateExportacion,
} from "../../../services/logisticaService";
import ExportacionForm from "./ExportacionForm";
import { useParams } from "react-router-dom";

const ExportacionEdit = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getExportacion(id).then((res) => setData(res.data));
  }, [id]);

  if (!data) return <p>Cargando...</p>;

  return (
    <ExportacionForm
      initialData={data}
      buttonText="Actualizar"
      onSubmit={async (form) => {
        await updateExportacion(id, form);
        alert("Actualizado");
      }}
    />
  );
};

export default ExportacionEdit;