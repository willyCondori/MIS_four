import { useEffect, useState } from "react";
import {
  getProducto,
  updateProducto,
} from "../../services/productosService";

import ProductoForm from "./ProductoForm";
import { useNavigate, useParams } from "react-router-dom";

const ProductoEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducto(id)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error(err);
        setData(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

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

      requiere_cert_origen: Boolean(form.requiere_cert_origen),
      requiere_cert_sanitario: Boolean(form.requiere_cert_sanitario),
      es_producto_controlado: Boolean(form.es_producto_controlado),
      activo: Boolean(form.activo),
    };

    try {
      await updateProducto(id, payload);
      alert("Actualizado correctamente");
      navigate("/productos"); // UX mejorada
    } catch (err) {
      console.log("ERROR BACKEND:", err.response?.data);
      alert("Error al actualizar");
    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando producto...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="aduanas-error">
        Producto no encontrado
      </div>
    );
  }

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">PRODUCTOS</p>
          <h2 className="table-title">Editar Producto</h2>
        </div>

        <button
          className="table-btn"
          onClick={() => navigate(-1)}
          title="Volver"
        >
          ←
        </button>
      </div>

      {/* FORM */}
      <ProductoForm
        initialData={data}
        buttonText="Actualizar"
        onSubmit={handleSubmit}
      />

    </div>
  );
};

export default ProductoEdit;