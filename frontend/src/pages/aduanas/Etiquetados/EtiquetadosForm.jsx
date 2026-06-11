import { useState } from "react";

const EtiquetadosForm = ({
  initialData = {},
  onSubmit,
  buttonText = "Guardar",
}) => {
  const [form, setForm] = useState({
    idiomas_requeridos: initialData.idiomas_requeridos || "",
    ingredientes: initialData.campos_obligatorios?.ingredientes || false,
    lote: initialData.campos_obligatorios?.lote || false,
    requiere_fecha_vencimiento:
      initialData.requiere_fecha_vencimiento || false,
    requiere_tabla_nutricional:
      initialData.requiere_tabla_nutricional || false,
    requiere_registro_sanitario:
      initialData.requiere_registro_sanitario || false,
    requiere_codigo_barras:
      initialData.requiere_codigo_barras || false,
    norma_vigente: initialData.norma_vigente || "",
    activo: initialData.activo ?? true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...form,
      campos_obligatorios: {
        ingredientes: form.ingredientes,
        lote: form.lote,
      },
    });
  };

  return (
    <div className="aduanas-form-card">
      <form onSubmit={handleSubmit} className="aduanas-form">

        {/* INPUTS */}
        <div className="form-group">
          <label className="form-label">Idiomas requeridos</label>
          <input
            className="form-input"
            name="idiomas_requeridos"
            value={form.idiomas_requeridos}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Norma vigente</label>
          <input
            className="form-input"
            name="norma_vigente"
            value={form.norma_vigente}
            onChange={handleChange}
          />
        </div>

        {/* CHECKBOXES */}
        <div className="form-checkbox">
          <input
            type="checkbox"
            name="ingredientes"
            checked={form.ingredientes}
            onChange={handleChange}
          />
          <label>Ingredientes obligatorios</label>
        </div>

        <div className="form-checkbox">
          <input
            type="checkbox"
            name="lote"
            checked={form.lote}
            onChange={handleChange}
          />
          <label>Lote obligatorio</label>
        </div>

        <div className="form-checkbox">
          <input
            type="checkbox"
            name="requiere_fecha_vencimiento"
            checked={form.requiere_fecha_vencimiento}
            onChange={handleChange}
          />
          <label>Fecha vencimiento</label>
        </div>

        <div className="form-checkbox">
          <input
            type="checkbox"
            name="requiere_tabla_nutricional"
            checked={form.requiere_tabla_nutricional}
            onChange={handleChange}
          />
          <label>Tabla nutricional</label>
        </div>

        <div className="form-checkbox">
          <input
            type="checkbox"
            name="requiere_registro_sanitario"
            checked={form.requiere_registro_sanitario}
            onChange={handleChange}
          />
          <label>Registro sanitario</label>
        </div>

        <div className="form-checkbox">
          <input
            type="checkbox"
            name="requiere_codigo_barras"
            checked={form.requiere_codigo_barras}
            onChange={handleChange}
          />
          <label>Código de barras</label>
        </div>

        <div className="form-checkbox">
          <input
            type="checkbox"
            name="activo"
            checked={form.activo}
            onChange={handleChange}
          />
          <label>Activo</label>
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

export default EtiquetadosForm;