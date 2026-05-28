import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import FitosanitarioForm from "./FitosanitariosForm";
import {
  getFitosanitarioById,
  updateFitosanitario,
} from "../../../services/aduanasService";

const FitosanitarioEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await getFitosanitarioById(id);
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleUpdate = async (formData) => {
    try {
      await updateFitosanitario(id, formData);
      alert("Actualizado correctamente");
      navigate("/dashboard/fitosanitarios");
    } catch (err) {
      console.error(err);
      alert("Error al actualizar");
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <div className="aduanas-wrapper">
      <h2 className="table-title">Editar Fitosanitario</h2>

      <FitosanitarioForm
        initialData={data}
        buttonText="Actualizar"
        onSubmit={handleUpdate}
      />
    </div>
  );
};

export default FitosanitarioEdit;