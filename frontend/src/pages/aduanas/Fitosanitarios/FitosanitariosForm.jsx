import { useState, useEffect } from "react";

const FitosanitarioForm = ({
  initialData = {},
  onSubmit,
  buttonText = "Guardar",
}) => {
  const [form, setForm] = useState({
    tipo_regulacion: "",
    descripcion: "",
    codigo_hs: "",
    descripcion_producto: "",
    plazo_tramite_dias: "",
    costo_estimado_usd: "",
    activo: true,
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        tipo_regulacion: initialData.tipo_regulacion || "",
        descripcion: initialData.descripcion || "",
        codigo_hs: initialData.codigo_hs || "",
        descripcion_producto: initialData.descripcion_producto || "",
        plazo_tramite_dias: initialData.plazo_tramite_dias || "",
        costo_estimado_usd: initialData.costo_estimado_usd || "",
        activo: initialData.activo ?? true,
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
      <form onSubmit={handleSubmit} className="aduanas-form">

        <div className="form-group">
          <label className="form-label">Tipo regulación</label>
          <input
            className="form-input"
            name="tipo_regulacion"
            value={form.tipo_regulacion}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Descripción</label>
          <textarea
            className="form-textarea"
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
          />
        </div>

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
            name="descripcion_producto"
            value={form.descripcion_producto}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Plazo (días)</label>
          <input
            type="number"
            className="form-input"
            name="plazo_tramite_dias"
            value={form.plazo_tramite_dias}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Costo USD</label>
          <input
            type="number"
            className="form-input"
            name="costo_estimado_usd"
            value={form.costo_estimado_usd}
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

export default FitosanitarioForm;