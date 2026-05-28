import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getItems,
  deleteItem,
} from "../../../services/logisticaService";
import ItemList from "./ItemList";

const ItemsPage = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const loadData = async () => {
    const res = await getItems();
    setData(res.data.results);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="item-page">
      <h2>Items de Exportación</h2>
      {/* BOTÓN CREAR */}
      <button
        onClick={() => navigate("/logistica/items/crear")}
        className="btn-create"
      >
        + Nuevo Item  
      </button>
      <ItemList
        data={data}
        onDelete={async (id) => {
          await deleteItem(id);
          loadData();
        }}
        onEdit={(id) => {
          navigate(`/logistica/items/editar/${id}`);
        }}
      />
    </div>
  );
};

export default ItemsPage;