import { useState } from "react";

const initialState = {
  numero_linea: "",
  cantidad: "",
  unidad_medida: "",
  precio_unitario_usd: "",
  descuento_pct: "0",
  peso_total_kg: "",
  lote: "",
  fecha_vencimiento: "",
  exportacion: "",
  producto: "",
};

const ItemForm = ({ initialData = initialState, onSubmit, buttonText }) => {
  const [form, setForm] = useState(initialData);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>

      <label>Número línea</label>
      <input name="numero_linea" value={form.numero_linea} onChange={handleChange} />

      <label>Cantidad</label>
      <input name="cantidad" value={form.cantidad} onChange={handleChange} />

      <label>Unidad medida</label>
      <input name="unidad_medida" value={form.unidad_medida} onChange={handleChange} />

      <label>Precio USD</label>
      <input name="precio_unitario_usd" value={form.precio_unitario_usd} onChange={handleChange} />

      <label>Descuento %</label>
      <input name="descuento_pct" value={form.descuento_pct} onChange={handleChange} />

      <label>Exportación ID</label>
      <input name="exportacion" value={form.exportacion} onChange={handleChange} />

      <label>Producto ID</label>
      <input name="producto" value={form.producto} onChange={handleChange} />

      <label>Lote</label>
      <input name="lote" value={form.lote || ""} onChange={handleChange} />

      <label>Fecha vencimiento</label>
      <input type="date" name="fecha_vencimiento" value={form.fecha_vencimiento || ""} onChange={handleChange} />

      <button type="submit">{buttonText}</button>

    </form>
  );
};

export default ItemForm;