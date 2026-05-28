import { createDocumento } from "../../../services/logisticaService";
import DocumentoForm from "./DocumentoForm";

const DocumentoCreate = () => {
  return (
    <DocumentoForm
      buttonText="Crear Documento"
      onSubmit={async (data) => {
        await createDocumento(data);
        alert("Documento creado");
      }}
    />
  );
};

export default DocumentoCreate;