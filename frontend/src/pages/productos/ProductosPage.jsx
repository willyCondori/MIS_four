import { useEffect, useState } from "react";
import {
  getProductos,
  deleteProducto,
} from "../../services/productosService";
import ProductoList from "./ProductoList";
import { useNavigate } from "react-router-dom";

const ProductosPage = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const loadData = async () => {
    const res = await getProductos();
    setData(res.data.results);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="prod-page">

      <h2>Productos</h2>

      <button
        onClick={() => navigate("/productos/crear")}
        className="btn-create"
      >
        + Nuevo Producto
      </button>

      <ProductoList
        data={data}
        onEdit={(id) => navigate(`/productos/editar/${id}`)}
        onDelete={async (id) => {
          await deleteProducto(id);
          loadData();
        }}
      />
    </div>
  );
};

export default ProductosPage;