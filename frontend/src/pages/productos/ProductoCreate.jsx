import { createProducto } from "../../services/productosService";
import ProductoForm from "./ProductoForm";
import { useNavigate } from "react-router-dom";

const ProductoCreate = () => {
    const navigate = useNavigate();

  return (
    <div>
      <button onClick={() => navigate(-1)}>← Volver</button>

      <ProductoForm
        buttonText="Crear Producto"
        onSubmit={async (data) => {
          await createProducto(data);
          alert("Producto creado");
          navigate("/productos"); // opcional
        }}
      />
    </div>
  );
};

export default ProductoCreate;