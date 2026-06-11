import ArancelForm from "./ArancelForm";
import { createArancel } from "../../../services/aduanasService";

const CrearArancel = () => {

  const handleSubmit = async (data) => {
    try {
      await createArancel(data);

      alert("Arancel creado correctamente");

    } catch (error) {
      console.error(error);
      alert("Error al crear arancel");
    }
  };

  return (
    <ArancelForm
      buttonText="Crear Arancel"
      onSubmit={handleSubmit}
    />
  );
};

export default CrearArancel;