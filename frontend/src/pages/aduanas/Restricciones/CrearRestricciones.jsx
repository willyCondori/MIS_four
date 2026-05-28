import { useNavigate } from "react-router-dom";
import RestriccionForm from "./RestriccionesForm";
import { createRestriccion } from "../../../services/aduanasService";

const RestriccionCreate = () => {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    try {
      await createRestriccion(data);
      alert("Restricción creada");
      navigate("/dashboard/restricciones");
    } catch (err) {
      console.error(err);
      alert("Error al crear");
    }
  };

  return (
    <div className="aduanas-wrapper">
      <h2 className="table-title">Crear Restricción</h2>

      <RestriccionForm
        buttonText="Crear"
        onSubmit={handleCreate}
      />
    </div>
  );
};

export default RestriccionCreate;