import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ArancelForm from "./ArancelForm";

import {
  getArancelById,
  updateArancel,
} from "../../../services/aduanasService";

const EditarArancel = () => {

  const { id } = useParams();

  const [initialData, setInitialData] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchArancel = async () => {

      try {

        const res = await getArancelById(id);

        setInitialData(res?.data ?? {});
      
    } catch (error) {

        console.error(error);
        alert("Error al cargar arancel");

      } finally {

        setLoading(false);

      }
    };

    fetchArancel();

  }, [id]);

  const handleSubmit = async (data) => {

    try {

      await updateArancel(id, data);

      alert("Arancel actualizado correctamente");

    } catch (error) {

      console.error(error);
      alert("Error al actualizar arancel");

    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando arancel...
      </div>
    );
  }

  return (
    <ArancelForm
      title="Editar Arancel"
      buttonText="Guardar Cambios"
      initialData={initialData}
      onSubmit={handleSubmit}
    />
  );
};

export default EditarArancel;