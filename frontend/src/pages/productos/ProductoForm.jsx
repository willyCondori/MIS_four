import { useState } from "react";

const initialState = {
  codigo_interno: "",
  nombre: "",
  descripcion: "",
  codigo_hs: "",
  categoria: "",
  subcategoria: "",
  unidad_medida: "",
  peso_unitario_kg: "",
  volumen_unitario_m3: "",
  requiere_cert_origen: false,
  requiere_cert_sanitario: false,
  es_producto_controlado: false,
  temperatura_conservacion: "",
  vida_util_dias: "",
  empresa: "",
  activo: true,
};

const ProductoForm = ({
  initialData = initialState,
  onSubmit,
  buttonText,
}) => {
  const [form, setForm] = useState(initialData);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="prod-form" onSubmit={handleSubmit}>

      <label>Código interno</label>
      <input name="codigo_interno" value={form.codigo_interno} onChange={handleChange} />

      <label>Nombre</label>
      <input name="nombre" value={form.nombre} onChange={handleChange} />

      <label>Descripción</label>
      <textarea name="descripcion" value={form.descripcion} onChange={handleChange} />

      <label>Código HS</label>
      <input name="codigo_hs" value={form.codigo_hs} onChange={handleChange} />

      <label>Categoría</label>
      <input name="categoria" value={form.categoria} onChange={handleChange} />

      <label>Subcategoría</label>
      <input name="subcategoria" value={form.subcategoria} onChange={handleChange} />

      <label>Unidad de medida</label>
      <input name="unidad_medida" value={form.unidad_medida} onChange={handleChange} />

      <label>Peso kg</label>
      <input name="peso_unitario_kg" value={form.peso_unitario_kg} onChange={handleChange} />

      <label>Volumen m³</label>
      <input name="volumen_unitario_m3" value={form.volumen_unitario_m3} onChange={handleChange} />

      <label>Temperatura conservación</label>
      <input name="temperatura_conservacion" value={form.temperatura_conservacion} onChange={handleChange} />

      <label>Vida útil días</label>
      <input name="vida_util_dias" value={form.vida_util_dias} onChange={handleChange} />

      <label>Empresa ID</label>
      <input name="empresa" value={form.empresa} onChange={handleChange} />

      <label>
        <input type="checkbox" name="requiere_cert_origen" checked={form.requiere_cert_origen} onChange={handleChange} />
        Requiere certificado origen
      </label>

      <label>
        <input type="checkbox" name="requiere_cert_sanitario" checked={form.requiere_cert_sanitario} onChange={handleChange} />
        Requiere certificado sanitario
      </label>

      <label>
        <input type="checkbox" name="es_producto_controlado" checked={form.es_producto_controlado} onChange={handleChange} />
        Producto controlado
      </label>

      <button type="submit">{buttonText}</button>

    </form>
  );
};

export default ProductoForm;