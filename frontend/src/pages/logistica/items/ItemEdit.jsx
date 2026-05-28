import { useEffect, useState } from "react";
import {
  getItems,
  updateItem,
} from "../../../services/logisticaService";
import ItemForm from "./ItemForm";
import { useParams } from "react-router-dom";

const ItemEdit = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getItems().then((res) => {
      const found = res.data.results.find((i) => i.id === Number(id));
      setData(found);
    });
  }, [id]);

  if (!data) return <p>Cargando...</p>;

  return (
    <ItemForm
      initialData={data}
      buttonText="Actualizar"
      onSubmit={async (form) => {
        await updateItem(id, form);
        alert("Actualizado");
      }}
    />
  );
};

export default ItemEdit;