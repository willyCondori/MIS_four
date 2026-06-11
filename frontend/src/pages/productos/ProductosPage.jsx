import { useEffect, useState } from "react";
import {
  getProductos,
  deleteProducto,
} from "../../services/productosService";

import ProductoList from "./ProductoList";
import { useNavigate } from "react-router-dom";

const ProductosPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getProductos();
      setData(res.data.results || []);
    } catch (error) {
      console.error(error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    const confirm = window.confirm("¿Eliminar producto?");
    if (!confirm) return;

    try {
      await deleteProducto(id);
      loadData();
    } catch (error) {
      console.error(error);
      alert("Error eliminando producto");
    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando productos...
      </div>
    );
  }

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">

        <div>
          <p className="table-mini-label">CATÁLOGO</p>
          <h2 className="table-title">Productos</h2>
        </div>

        <button
          className="aduanas-add-btn"
          onClick={() => navigate("/productos/crear")}
        >
          + Crear Producto
        </button>

      </div>

      {/* LISTA */}
      <ProductoList
        data={data}
        onEdit={(id) => navigate(`/productos/editar/${id}`)}
        onDelete={handleDelete}
      />

    </div>
  );
};

export default ProductosPage;