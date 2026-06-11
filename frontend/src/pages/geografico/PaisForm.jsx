import { useState } from "react";

const initialState = {
  codigo_iso2: "",
  codigo_iso3: "",
  nombre: "",
  nombre_en: "",
  region: "",
  moneda_codigo: "",
  moneda_nombre: "",
  idioma_oficial: "",
  zona_horaria: "",
  acuerdo_comercial: "",
  activo: true,
};

const PaisForm = ({
  initialData = initialState,
  onSubmit,
  buttonText = "Guardar",
}) => {
  const [form, setForm] = useState(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="aduanas-form-card">

      <form className="aduanas-form" onSubmit={handleSubmit}>

        {/* ISO2 */}
        <div className="form-group">
          <label className="form-label">Código ISO2</label>
          <input
            className="form-input"
            type="text"
            name="codigo_iso2"
            value={form.codigo_iso2}
            onChange={handleChange}
          />
        </div>

        {/* ISO3 */}
        <div className="form-group">
          <label className="form-label">Código ISO3</label>
          <input
            className="form-input"
            type="text"
            name="codigo_iso3"
            value={form.codigo_iso3}
            onChange={handleChange}
          />
        </div>

        {/* Nombre */}
        <div className="form-group">
          <label className="form-label">Nombre</label>
          <input
            className="form-input"
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
          />
        </div>

        {/* Nombre EN */}
        <div className="form-group">
          <label className="form-label">Nombre Inglés</label>
          <input
            className="form-input"
            type="text"
            name="nombre_en"
            value={form.nombre_en}
            onChange={handleChange}
          />
        </div>

        {/* Región */}
        <div className="form-group">
          <label className="form-label">Región</label>
          <input
            className="form-input"
            type="text"
            name="region"
            value={form.region}
            onChange={handleChange}
          />
        </div>

        {/* Moneda Código */}
        <div className="form-group">
          <label className="form-label">Código Moneda</label>
          <input
            className="form-input"
            type="text"
            name="moneda_codigo"
            value={form.moneda_codigo}
            onChange={handleChange}
          />
        </div>

        {/* Moneda Nombre */}
        <div className="form-group">
          <label className="form-label">Nombre Moneda</label>
          <input
            className="form-input"
            type="text"
            name="moneda_nombre"
            value={form.moneda_nombre}
            onChange={handleChange}
          />
        </div>

        {/* Idioma */}
        <div className="form-group">
          <label className="form-label">Idioma Oficial</label>
          <input
            className="form-input"
            type="text"
            name="idioma_oficial"
            value={form.idioma_oficial}
            onChange={handleChange}
          />
        </div>

        {/* Zona Horaria */}
        <div className="form-group">
          <label className="form-label">Zona Horaria</label>
          <input
            className="form-input"
            type="text"
            name="zona_horaria"
            value={form.zona_horaria}
            onChange={handleChange}
          />
        </div>

        {/* Acuerdo */}
        <div className="form-group">
          <label className="form-label">Acuerdo Comercial</label>
          <input
            className="form-input"
            type="text"
            name="acuerdo_comercial"
            value={form.acuerdo_comercial}
            onChange={handleChange}
          />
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

export default PaisForm;