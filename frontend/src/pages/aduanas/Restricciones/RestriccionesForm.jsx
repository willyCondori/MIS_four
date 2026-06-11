import { useState, useEffect } from "react";

const RestriccionForm = ({
  initialData = {},
  onSubmit,
  buttonText = "Guardar",
}) => {
  const [form, setForm] = useState({
    codigo_hs: "",
    producto_descripcion: "",
    tipo_restriccion: "",
    descripcion_restriccion: "",
    autoridad_competente: "",
    activo: true,
    fecha_vigencia_desde: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        codigo_hs: initialData.codigo_hs || "",
        producto_descripcion: initialData.producto_descripcion || "",
        tipo_restriccion: initialData.tipo_restriccion || "",
        descripcion_restriccion: initialData.descripcion_restriccion || "",
        autoridad_competente: initialData.autoridad_competente || "",
        activo: initialData.activo ?? true,
        fecha_vigencia_desde:
          initialData.fecha_vigencia_desde || "",
      });
    }
  }, [initialData]);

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

        <div className="form-group">
          <label className="form-label">HS Code</label>
          <input
            className="form-input"
            name="codigo_hs"
            value={form.codigo_hs}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Producto</label>
          <input
            className="form-input"
            name="producto_descripcion"
            value={form.producto_descripcion}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Tipo restricción</label>
          <input
            className="form-input"
            name="tipo_restriccion"
            value={form.tipo_restriccion}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Descripción</label>
          <textarea
            className="form-textarea"
            name="descripcion_restriccion"
            value={form.descripcion_restriccion}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Autoridad</label>
          <input
            className="form-input"
            name="autoridad_competente"
            value={form.autoridad_competente}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Fecha vigencia</label>
          <input
            type="date"
            className="form-input"
            name="fecha_vigencia_desde"
            value={form.fecha_vigencia_desde}
            onChange={handleChange}
          />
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

        <div className="form-actions">
          <button type="submit" className="form-btn">
            {buttonText}
          </button>
        </div>

      </form>
    </div>
  );
};

export default RestriccionForm;