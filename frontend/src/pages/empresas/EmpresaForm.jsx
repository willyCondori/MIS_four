import { useState } from "react";

const initialState = {
  razon_social: "",
  ruc_nit: "",
  pais_origen: "",
  direccion: "",
  telefono: "",
  email: "",
  representante: "",
  cert_iso9001: false,
  cert_bpm: false,
  cert_haccp: false,
  cert_otros: "",
  activo: true,
};

const EmpresaForm = ({
  initialData = initialState,
  onSubmit,
  buttonText = "Guardar",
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
    <div className="aduanas-form-card">

      <form className="aduanas-form" onSubmit={handleSubmit}>

        {/* Razón Social */}
        <div className="form-group">
          <label className="form-label">Razón Social</label>
          <input
            className="form-input"
            type="text"
            name="razon_social"
            value={form.razon_social}
            onChange={handleChange}
            required
          />
        </div>

        {/* RUC / NIT */}
        <div className="form-group">
          <label className="form-label">RUC / NIT</label>
          <input
            className="form-input"
            type="text"
            name="ruc_nit"
            value={form.ruc_nit}
            onChange={handleChange}
          />
        </div>

        {/* País */}
        <div className="form-group">
          <label className="form-label">País Origen</label>
          <input
            className="form-input"
            type="text"
            name="pais_origen"
            value={form.pais_origen}
            onChange={handleChange}
          />
        </div>

        {/* Dirección */}
        <div className="form-group">
          <label className="form-label">Dirección</label>
          <input
            className="form-input"
            type="text"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
          />
        </div>

        {/* Teléfono */}
        <div className="form-group">
          <label className="form-label">Teléfono</label>
          <input
            className="form-input"
            type="text"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label className="form-label">Correo</label>
          <input
            className="form-input"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* Representante */}
        <div className="form-group">
          <label className="form-label">Representante</label>
          <input
            className="form-input"
            type="text"
            name="representante"
            value={form.representante}
            onChange={handleChange}
          />
        </div>

        {/* Otras Certificaciones */}
        <div className="form-group">
          <label className="form-label">Otras Certificaciones</label>
          <input
            className="form-input"
            type="text"
            name="cert_otros"
            value={form.cert_otros}
            onChange={handleChange}
          />
        </div>

        {/* CHECKS */}
        <div className="form-group" style={{ gridColumn: "1 / -1" }}>
          <label className="form-label">Certificaciones</label>

          <div className="form-checkbox">
            <input
              type="checkbox"
              name="cert_iso9001"
              checked={form.cert_iso9001}
              onChange={handleChange}
            />
            <span>ISO 9001</span>
          </div>

          <div className="form-checkbox">
            <input
              type="checkbox"
              name="cert_bpm"
              checked={form.cert_bpm}
              onChange={handleChange}
            />
            <span>BPM</span>
          </div>

          <div className="form-checkbox">
            <input
              type="checkbox"
              name="cert_haccp"
              checked={form.cert_haccp}
              onChange={handleChange}
            />
            <span>HACCP</span>
          </div>
        </div>

        {/* BOTÓN */}
        <div className="form-actions">
          <button type="submit" className="form-btn">
            {buttonText}
          </button>
        </div>

      </form>
    </div>
  );
};

export default EmpresaForm;