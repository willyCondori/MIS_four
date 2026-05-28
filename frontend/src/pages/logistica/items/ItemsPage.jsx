import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getItems,
  deleteItem,
} from "../../../services/logisticaService";

import ItemList from "./ItemList";

const ItemsPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getItems();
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
    const confirm = window.confirm("¿Eliminar item?");
    if (!confirm) return;

    try {
      await deleteItem(id);
      loadData();
    } catch (error) {
      console.error(error);
      alert("Error eliminando item");
    }
  };

  if (loading) {
    return (
      <div className="aduanas-loading">
        Cargando items...
      </div>
    );
  }

  return (
    <div className="aduanas-table-card">

      {/* HEADER */}
      <div className="aduanas-table-top">

        <div>
          <p className="table-mini-label">LOGÍSTICA</p>
          <h2 className="table-title">Items de Exportación</h2>
        </div>

        <button
          className="aduanas-add-btn"
          onClick={() => navigate("/logistica/items/crear")}
        >
          + Nuevo Item
        </button>

      </div>

      {/* LISTA */}
      <ItemList
        data={data}
        onDelete={handleDelete}
        onEdit={(id) =>
          navigate(`/logistica/items/editar/${id}`)
        }
      />

    </div>
  );
};

export default ItemsPage;