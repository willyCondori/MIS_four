import { createItem } from "../../../services/logisticaService";
import ItemForm from "./ItemForm";

const ItemCreate = () => {
  return (
    <ItemForm
      buttonText="Crear Item"
      onSubmit={async (data) => {
        await createItem(data);
        alert("Item creado");
      }}
    />
  );
};

export default ItemCreate;