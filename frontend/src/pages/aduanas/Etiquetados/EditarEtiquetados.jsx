import { useEffect, useState } from "react";
import { getEtiquetados, updateEtiquetado } from "../../../services/aduanasService";
import EtiquetadosForm from "./EtiquetadosForm";
import { useParams, useNavigate } from "react-router-dom";

const EditarEtiquetado = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const res = await getEtiquetados(id);
      setData(res.data);
    };
    fetch();
  }, [id]);

  const handleSubmit = async (formData) => {
    await updateEtiquetado(id, formData);
    navigate("/aduanas/etiquetados");
  };

  if (!data) {
    return <div className="aduanas-loading">Cargando...</div>;
  }

  return (
    <div className="aduanas-wrapper">
      <div className="aduanas-header">
        <div>
          <p className="aduanas-eyebrow">ADUANAS</p>
          <h1 className="aduanas-page-title">EDITAR ETIQUETADO</h1>
        </div>
      </div>

      <EtiquetadosForm
        initialData={data}
        onSubmit={handleSubmit}
        buttonText="Actualizar"
      />
    </div>
  );
};

export default EditarEtiquetado;