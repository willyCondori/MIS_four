import { useEffect, useState } from "react";
import { getDocumento, updateDocumento } from "../../../services/logisticaService";
import DocumentoForm from "./DocumentoForm";
import { useParams } from "react-router-dom";

const DocumentoEdit = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getDocumento(id).then((res) => setData(res.data));
  }, [id]);

  if (!data) return <p>Cargando...</p>;

  return (
    <DocumentoForm
      initialData={data}
      buttonText="Actualizar"
      onSubmit={async (form) => {
        await updateDocumento(id, form);
        alert("Actualizado");
      }}
    />
  );
};

export default DocumentoEdit;