import FitosanitarioForm from "./FitosanitariosForm";
import { createFitosanitario } from "../../../services/aduanasService";
import { useNavigate } from "react-router-dom";

const FitosanitarioCreate = () => {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    try {
      await createFitosanitario(data);
      alert("Fitosanitario creado");
      navigate("/dashboard/fitosanitarios");
    } catch (err) {
      console.error(err);
      alert("Error al crear");
    }
  };

  return (
    <div className="aduanas-wrapper">
      <h2 className="table-title">Crear Fitosanitario</h2>

      <FitosanitarioForm
        buttonText="Crear"
        onSubmit={handleCreate}
      />
    </div>
  );
};

export default FitosanitarioCreate;