import { useState } from "react";

const initialState = {
  numero_exportacion: "",
  empresa: "",
  pais_destino: "",
  distribuidor: "",
  fecha_embarque: "",
  fecha_llegada_estimada: "",
  incoterm: "",
  via_transporte: "",
  empresa_naviera: "",
  numero_contenedor: "",
  numero_bl: "",
  puerto_embarque: "",
  puerto_destino: "",
  valor_fob_usd: "",
  flete_usd: "",
  seguro_usd: "",
  estado: "borrador",
  observaciones: "",
};

const ExportacionForm = ({ initialData = initialState, onSubmit, buttonText }) => {
  const [form, setForm] = useState(initialData);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="exp-form" onSubmit={handleSubmit}>

      <label>N° Exportación</label>
      <input name="numero_exportacion" value={form.numero_exportacion} onChange={handleChange} />

      <label>Empresa ID</label>
      <input name="empresa" value={form.empresa} onChange={handleChange} />

      <label>País destino ID</label>
      <input name="pais_destino" value={form.pais_destino} onChange={handleChange} />

      <label>Distribuidor ID</label>
      <input name="distribuidor" value={form.distribuidor} onChange={handleChange} />

      <label>Fecha embarque</label>
      <input type="date" name="fecha_embarque" value={form.fecha_embarque} onChange={handleChange} />

      <label>Incoterm</label>
      <select name="incoterm" value={form.incoterm} onChange={handleChange}>
        <option value="">Seleccione</option>
        <option value="FOB">FOB</option>
        <option value="CIF">CIF</option>
        <option value="CFR">CFR</option>
        <option value="EXW">EXW</option>
      </select>

      <label>Via transporte</label>
      <select name="via_transporte" value={form.via_transporte} onChange={handleChange}>
        <option value="maritimo">Marítimo</option>
        <option value="aereo">Aéreo</option>
        <option value="terrestre">Terrestre</option>
        <option value="multimodal">Multimodal</option>
      </select>

      <label>Estado</label>
      <select name="estado" value={form.estado} onChange={handleChange}>
        <option value="borrador">Borrador</option>
        <option value="confirmada">Confirmada</option>
        <option value="en_transito">En tránsito</option>
        <option value="entregada">Entregada</option>
      </select>

      <label>Observaciones</label>
      <textarea name="observaciones" value={form.observaciones} onChange={handleChange} />

      <button type="submit">{buttonText}</button>

    </form>
  );
};

export default ExportacionForm;