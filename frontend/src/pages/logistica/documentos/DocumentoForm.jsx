import { useState } from "react";

const initialState = {
  tipo_documento: "",
  numero_documento: "",
  entidad_emisora: "",
  fecha_emision: "",
  fecha_vencimiento: "",
  archivo_url: "",
  estado: "pendiente",
  observaciones: "",
  exportacion: "",
};

const DocumentoForm = ({ initialData = initialState, onSubmit, buttonText }) => {
  const [form, setForm] = useState(initialData);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="doc-form" onSubmit={handleSubmit}>

      <label>Tipo Documento</label>
      <input name="tipo_documento" value={form.tipo_documento} onChange={handleChange} />

      <label>Número Documento</label>
      <input name="numero_documento" value={form.numero_documento} onChange={handleChange} />

      <label>Entidad Emisora</label>
      <input name="entidad_emisora" value={form.entidad_emisora || ""} onChange={handleChange} />

      <label>Fecha Emisión</label>
      <input type="date" name="fecha_emision" value={form.fecha_emision || ""} onChange={handleChange} />

      <label>Fecha Vencimiento</label>
      <input type="date" name="fecha_vencimiento" value={form.fecha_vencimiento || ""} onChange={handleChange} />

      <label>Archivo URL</label>
      <input name="archivo_url" value={form.archivo_url || ""} onChange={handleChange} />

      <label>Estado</label>
      <select name="estado" value={form.estado} onChange={handleChange}>
        <option value="pendiente">Pendiente</option>
        <option value="emitido">Emitido</option>
        <option value="aprobado">Aprobado</option>
        <option value="rechazado">Rechazado</option>
        <option value="vencido">Vencido</option>
      </select>

      <label>Observaciones</label>
      <textarea name="observaciones" value={form.observaciones || ""} onChange={handleChange} />

      <label>Exportación ID</label>
      <input name="exportacion" value={form.exportacion} onChange={handleChange} />

      <button type="submit">{buttonText}</button>

    </form>
  );
};

export default DocumentoForm;