import { useState } from "react";

const ArancelForm = ({
  initialData = {},
  onSubmit,
  buttonText = "Guardar",
}) => {
  const [form, setForm] = useState(() => ({
    codigo_hs: initialData.codigo_hs ?? "",
    descripcion_partida: initialData.descripcion_partida ?? "",
    arancel_ad_valorem: initialData.arancel_ad_valorem ?? "",
    arancel_especifico: initialData.arancel_especifico ?? "",
    unidad_arancel_esp: initialData.unidad_arancel_esp ?? "",
    iva_importacion: initialData.iva_importacion ?? "",
    otros_impuestos: initialData.otros_impuestos ?? "",
    descripcion_otros: initialData.descripcion_otros ?? "",
    tiene_preferencia: initialData.tiene_preferencia ?? false,
    acuerdo_preferencia: initialData.acuerdo_preferencia ?? "",
    arancel_preferencial: initialData.arancel_preferencial ?? "",
    fecha_vigencia_desde: initialData.fecha_vigencia_desde ?? "",
    fecha_vigencia_hasta: initialData.fecha_vigencia_hasta ?? "",
    activo: initialData.activo ?? true,
    fuente: initialData.fuente ?? "",
    pais_destino: initialData.pais_destino ?? "",
  }));

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
  };

  return (
    <div className="aduanas-form-card">
      <form onSubmit={handleSubmit} className="aduanas-form">

        {/* Código HS */}
        <div className="form-group">
          <label className="form-label">Código HS</label>
          <input
            className="form-input"
            name="codigo_hs"
            value={form.codigo_hs}
            onChange={handleChange}
          />
        </div>

        {/* Descripción */}
        <div className="form-group">
          <label className="form-label">Descripción Partida</label>
          <input
            className="form-input"
            name="descripcion_partida"
            value={form.descripcion_partida}
            onChange={handleChange}
          />
        </div>

        {/* Ad Valorem */}
        <div className="form-group">
          <label className="form-label">Arancel Ad Valorem</label>
          <input
            className="form-input"
            name="arancel_ad_valorem"
            value={form.arancel_ad_valorem}
            onChange={handleChange}
          />
        </div>

        {/* IVA */}
        <div className="form-group">
          <label className="form-label">IVA Importación</label>
          <input
            className="form-input"
            name="iva_importacion"
            value={form.iva_importacion}
            onChange={handleChange}
          />
        </div>

        {/* Específico */}
        <div className="form-group">
          <label className="form-label">Arancel Específico</label>
          <input
            className="form-input"
            name="arancel_especifico"
            value={form.arancel_especifico}
            onChange={handleChange}
          />
        </div>

        {/* Unidad */}
        <div className="form-group">
          <label className="form-label">Unidad Arancel Específico</label>
          <input
            className="form-input"
            name="unidad_arancel_esp"
            value={form.unidad_arancel_esp}
            onChange={handleChange}
          />
        </div>

        {/* Otros impuestos */}
        <div className="form-group">
          <label className="form-label">Otros Impuestos</label>
          <input
            className="form-input"
            name="otros_impuestos"
            value={form.otros_impuestos}
            onChange={handleChange}
          />
        </div>

        {/* Descripción otros */}
        <div className="form-group">
          <label className="form-label">Descripción Otros</label>
          <textarea
            className="form-textarea"
            name="descripcion_otros"
            value={form.descripcion_otros}
            onChange={handleChange}
          />
        </div>

        {/* País destino */}
        <div className="form-group">
          <label className="form-label">País Destino</label>
          <input
            className="form-input"
            name="pais_destino"
            value={form.pais_destino}
            onChange={handleChange}
          />
        </div>

        {/* CHECKBOXES */}
        <div className="form-checkbox">
          <input
            type="checkbox"
            name="tiene_preferencia"
            checked={form.tiene_preferencia}
            onChange={handleChange}
          />
          <label>Tiene Preferencia</label>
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

export default ArancelForm;