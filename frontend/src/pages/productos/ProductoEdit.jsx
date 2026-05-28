import { useEffect, useState } from "react";
import {
  getProducto,
  updateProducto,
} from "../../services/productosService";
import ProductoForm from "./ProductoForm";
import { useParams } from "react-router-dom";

const ProductoEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    getProducto(id).then((res) => {
      setData(res.data);
    });
  }, [id]);

  if (!data) return <p>Cargando...</p>;

  const handleSubmit = async (form) => {
    const payload = {
      ...form,

      empresa: Number(form.empresa),

      peso_unitario_kg: form.peso_unitario_kg
        ? Number(form.peso_unitario_kg)
        : null,

      volumen_unitario_m3: form.volumen_unitario_m3
        ? Number(form.volumen_unitario_m3)
        : null,

      vida_util_dias: form.vida_util_dias
        ? Number(form.vida_util_dias)
        : null,

      // 🔥 FIX booleanos por seguridad
      requiere_cert_origen: Boolean(form.requiere_cert_origen),
      requiere_cert_sanitario: Boolean(form.requiere_cert_sanitario),
      es_producto_controlado: Boolean(form.es_producto_controlado),
      activo: Boolean(form.activo),
    };

    try {
      await updateProducto(id, payload);
      alert("Actualizado correctamente");
    } catch (err) {
      console.log("ERROR BACKEND:", err.response?.data);
      alert("Error al actualizar");
    }
  };

  return (
    <div>
      <button onClick={() => navigate(-1)}>← Volver</button>

      <ProductoForm
        initialData={data}
        buttonText="Actualizar"
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ProductoEdit;