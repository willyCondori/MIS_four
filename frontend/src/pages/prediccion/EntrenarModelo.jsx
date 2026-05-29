import { useState } from "react";
import { entrenarModelo } from "../../services/iaServices";

const EntrenarModelo = () => {
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const handleEntrenar = async () => {
    try {
      setLoading(true);

      const res = await entrenarModelo();

      setMensaje(res.data?.message || "Modelo entrenado correctamente");
    } catch (error) {
      setMensaje("Error al entrenar modelo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="entrenar-card">

      <h2 className="entrenar-title">
        Entrenamiento IA
      </h2>

      <p className="entrenar-desc">
        Ejecuta el proceso de entrenamiento del modelo
        de machine learning con los datos históricos.
      </p>

      <button
        onClick={handleEntrenar}
        disabled={loading}
        className="entrenar-btn"
      >
        {loading ? "Entrenando..." : "Entrenar Modelo"}
      </button>

      {mensaje && (
        <div className="entrenar-msg">
          {mensaje}
        </div>
      )}

    </div>
  );
};

export default EntrenarModelo;