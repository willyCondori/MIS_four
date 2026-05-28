import { createExportacion } from "../../../services/logisticaService";
import ExportacionForm from "./ExportacionForm";

const ExportacionCreate = () => {
  return (
    <ExportacionForm
      buttonText="Crear Exportación"
      onSubmit={async (data) => {
        await createExportacion(data);
        alert("Exportación creada");
      }}
    />
  );
};

export default ExportacionCreate;