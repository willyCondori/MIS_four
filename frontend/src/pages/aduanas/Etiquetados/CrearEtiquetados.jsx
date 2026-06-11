import { createEtiquetado } from "../../../services/aduanasService";
import EtiquetadosForm from "./EtiquetadosForm";
import { useNavigate } from "react-router-dom";

const CrearEtiquetado = () => {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await createEtiquetado(data);
    navigate("/aduanas/etiquetados");
  };

  return (
    <div className="aduanas-wrapper">
      <div className="aduanas-header">
        <div>
          <p className="aduanas-eyebrow">ADUANAS</p>
          <h1 className="aduanas-page-title">CREAR ETIQUETADO</h1>
        </div>
      </div>

      <EtiquetadosForm
        onSubmit={handleSubmit}
        buttonText="Crear Registro"
      />
    </div>
  );
};

export default CrearEtiquetado;