import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import RestriccionForm from "./RestriccionesForm";
import {
  getRestriccionById,
  updateRestriccion,
} from "../../../services/aduanasService";

const RestriccionEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await getRestriccionById(id);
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
      await updateRestriccion(id, formData);
      alert("Actualizado correctamente");
      navigate("/dashboard/restricciones");
    } catch (err) {
      console.error(err);
      alert("Error al actualizar");
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <div className="aduanas-wrapper">
      <h2 className="table-title">Editar Restricción</h2>

      <RestriccionForm
        initialData={data}
        buttonText="Actualizar"
        onSubmit={handleUpdate}
      />
    </div>
  );
};

export default RestriccionEdit;