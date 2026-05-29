import { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, Cell,
} from "recharts";

const BASE_URL = "http://127.0.0.1:8000";

const MESES = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
const COLORS = ["#185FA5", "#22d3ee", "#f59e0b"];

/* ── helpers ── */
const fetchJSON = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(`Error ${r.status}`); return r.json(); });

const PrediccionVentas = () => {
  /* catálogos */
  const [productos,     setProductos]     = useState([]);
  const [distribuidores, setDistribuidores] = useState([]);
  const [loadingCat,    setLoadingCat]    = useState(true);
  const [errorCat,      setErrorCat]      = useState(null);

  /* form */
  const [form, setForm] = useState({
    producto_id: "",
    distribuidor_id: "",
    precio: "",
    anio_inicio: "",
    anio_fin: "",
  });

  /* resultado */
  const [resultado,  setResultado]  = useState(null);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState(null);
  const [chartType,  setChartType]  = useState("line");

  /* ── cargar catálogos al montar ── */
  useEffect(() => {
    setLoadingCat(true);
    Promise.all([
      fetchJSON(`${BASE_URL}/api/productos/?activo=true`),
      fetchJSON(`${BASE_URL}/api/distribuidores/agentes/?activo=true`),
    ])
      .then(([prods, dists]) => {
        setProductos(Array.isArray(prods) ? prods : (prods.results ?? []));
        setDistribuidores(Array.isArray(dists) ? dists : (dists.results ?? []));
      })
      .catch((e) => setErrorCat(e.message))
      .finally(() => setLoadingCat(false));
  }, []);
  
  const handleProductoChange = async (e) => {
    const id = e.target.value;
    setForm((prev) => ({ ...prev, producto_id: id, precio: "" }));

    if (!id) return;
    try {
      const prod = await fetchJSON(`${BASE_URL}/api/productos/${id}/`);
      console.log("Producto recibido:", prod); // 👈 mirá esto en DevTools
      setForm((prev) => ({ ...prev, precio: prod.precio ?? "" }));
    } catch (err) {
      console.error("Error al obtener producto:", err);
    }
  };
  
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  /* ── submit predicción ── */
  const handleSubmit = async () => {
    if (!form.producto_id || !form.distribuidor_id || !form.precio || !form.anio_inicio || !form.anio_fin) {
      setError("Completá todos los campos antes de continuar.");
      return;
    }
    setLoading(true);
    setError(null);
    setResultado(null);

    try {
      const res = await fetch(`${BASE_URL}/api/ml/predict/ventas/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          producto_id:     Number(form.producto_id),
          distribuidor_id: Number(form.distribuidor_id),
          precio:          Number(form.precio),
          anio_inicio:     Number(form.anio_inicio),
          anio_fin:        Number(form.anio_fin),
        }),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const data = await res.json();
      setResultado(data.predicciones);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ── datos para gráficos ── */
  const anosDisponibles = resultado ? [...new Set(resultado.map((p) => p.anio))] : [];

  const datosLinea = MESES.map((nombreMes, i) => {
    const punto = { mes: nombreMes };
    anosDisponibles.forEach((anio) => {
      const found = resultado.find((p) => p.anio === anio && p.mes === i + 1);
      punto[anio] = found ? Math.round(found.ventas * 100) / 100 : 0;
    });
    return punto;
  });

  const datosBarra = anosDisponibles.map((anio) => ({
    anio: String(anio),
    total: Math.round(
      resultado.filter((p) => p.anio === anio).reduce((a, p) => a + p.ventas, 0) * 100
    ) / 100,
  }));

  /* ── producto/distribuidor seleccionado (para mostrar nombre) ── */
  const prodSel = productos.find((p) => String(p.id) === String(form.producto_id));
  const distSel = distribuidores.find((d) => String(d.id) === String(form.distribuidor_id));

  /* ═══════════════ RENDER ═══════════════ */
  return (
    <div className="prediccion-card">

      {/* Título */}
      <p className="prediccion-eyebrow">Inteligencia artificial</p>
      <h2 className="prediccion-form-title">Predicción de Ventas</h2>
      <div className="prediccion-line" />

      {/* Error de catálogo */}
      {errorCat && (
        <div className="prediccion-error">
          ⚠️ No se pudieron cargar productos/distribuidores: {errorCat}
        </div>
      )}

      {/* ── Formulario ── */}
      <div className="prediccion-form" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>

        {/* Select Producto */}
        <div className="prediccion-field">
          <label className="prediccion-label">Producto</label>
          <select
            name="producto_id"
            value={form.producto_id}
            onChange={handleProductoChange}
            className="prediccion-input prediccion-select"
            disabled={loadingCat}
          >
            <option value="">
              {loadingCat ? "Cargando..." : "— Seleccionar —"}
            </option>
            {productos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre} {p.codigo_interno ? `(${p.codigo_interno})` : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Select Distribuidor */}
        <div className="prediccion-field">
          <label className="prediccion-label">Distribuidor</label>
          <select
            name="distribuidor_id"
            value={form.distribuidor_id}
            onChange={handleChange}
            className="prediccion-input prediccion-select"
            disabled={loadingCat}
          >
            <option value="">
              {loadingCat ? "Cargando..." : "— Seleccionar —"}
            </option>
            {distribuidores.map((d) => (
              <option key={d.id} value={d.id}>
                {d.razon_social}
              </option>
            ))}
          </select>
        </div>

        {/* Precio */}
        <div className="prediccion-field">
          <label className="prediccion-label">Precio (USD)</label>
          <input
            type="number"
            name="precio"
            placeholder="Ej: 25.50"
            value={form.precio}
            onChange={handleChange}
            className="prediccion-input"
            min="0"
            step="0.01"
            style={form.precio ? { borderColor: "#22d3ee" } : {}}  // 👈 resalta cuando está lleno

          />
        </div>

        {/* Año inicio */}
        <div className="prediccion-field">
          <label className="prediccion-label">Año inicio</label>
          <input
            type="number"
            name="anio_inicio"
            placeholder="Ej: 2024"
            value={form.anio_inicio}
            onChange={handleChange}
            className="prediccion-input"
            min="2000"
            max="2100"
          />
        </div>

        {/* Año fin */}
        <div className="prediccion-field">
          <label className="prediccion-label">Año fin</label>
          <input
            type="number"
            name="anio_fin"
            placeholder="Ej: 2026"
            value={form.anio_fin}
            onChange={handleChange}
            className="prediccion-input"
            min="2000"
            max="2100"
          />
        </div>

        {/* Botón */}
        <div className="prediccion-field" style={{ display: "flex", alignItems: "flex-end" }}>
          <button
            className="prediccion-btn"
            onClick={handleSubmit}
            disabled={loading || loadingCat}
            style={{ margin: 0 }}
          >
            {loading ? "Calculando…" : "Generar Predicción"}
          </button>
        </div>
      </div>

      {/* Resumen selección */}
      {(prodSel || distSel) && (
        <div className="prediccion-result" style={{ padding: "12px 16px", marginTop: 12 }}>
          {prodSel && (
            <span style={{ marginRight: 24 }}>
              <strong>Producto:</strong> {prodSel.nombre}
            </span>
          )}
          {distSel && (
            <span>
              <strong>Distribuidor:</strong> {distSel.razon_social}
            </span>
          )}
        </div>
      )}

      {/* Error de predicción */}
      {error && <div className="prediccion-error">⚠️ {error}</div>}

      {/* ── Resultados ── */}
      {resultado && (
        <div style={{ marginTop: 28 }}>

          {/* Stats */}
          <div className="prediccion-stats">
            {datosBarra.map((d, i) => (
              <div key={d.anio} className="prediccion-stat">
                <div className="prediccion-stat-number" style={{ color: COLORS[i % COLORS.length] }}>
                  {d.total.toLocaleString("es-BO", { maximumFractionDigits: 0 })}
                </div>
                <div className="prediccion-stat-label">Total {d.anio}</div>
              </div>
            ))}
          </div>

          {/* Toggle */}
          <div className="prediccion-toggle-row" style={{ marginTop: 28 }}>
            <button
              className={`prediccion-toggle-btn ${chartType === "line" ? "active" : ""}`}
              onClick={() => setChartType("line")}
            >
              Líneas por Mes
            </button>
            <button
              className={`prediccion-toggle-btn ${chartType === "bar" ? "active" : ""}`}
              onClick={() => setChartType("bar")}
            >
              Total por Año
            </button>
          </div>

          {/* Gráfico líneas */}
          {chartType === "line" && (
            <div className="prediccion-chart-box">
              <h3 className="prediccion-chart-title">Ventas mensuales por año</h3>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={datosLinea} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#D3D1C7" />
                  <XAxis dataKey="mes" tick={{ fontSize: 12, fontFamily: "Barlow, sans-serif" }} />
                  <YAxis tick={{ fontSize: 12, fontFamily: "Barlow, sans-serif" }} />
                  <Tooltip
                    formatter={(v) => [`${v} uds.`, ""]}
                    contentStyle={{ fontFamily: "Barlow, sans-serif", fontSize: 13, borderRadius: 0, border: "1px solid #D3D1C7" }}
                  />
                  <Legend wrapperStyle={{ fontFamily: "Barlow, sans-serif", fontSize: 13 }} />
                  {anosDisponibles.map((anio, i) => (
                    <Line
                      key={anio}
                      type="monotone"
                      dataKey={anio}
                      stroke={COLORS[i % COLORS.length]}
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 6 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Gráfico barras */}
          {chartType === "bar" && (
            <div className="prediccion-chart-box">
              <h3 className="prediccion-chart-title">Total de ventas por año</h3>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={datosBarra} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#D3D1C7" />
                  <XAxis dataKey="anio" tick={{ fontSize: 13, fontFamily: "Barlow, sans-serif" }} />
                  <YAxis tick={{ fontSize: 12, fontFamily: "Barlow, sans-serif" }} />
                  <Tooltip
                    formatter={(v) => [`${v} uds.`, "Total"]}
                    contentStyle={{ fontFamily: "Barlow, sans-serif", fontSize: 13, borderRadius: 0, border: "1px solid #D3D1C7" }}
                  />
                  <Bar dataKey="total" radius={[0, 0, 0, 0]}>
                    {datosBarra.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Tabla detalle */}
          <div className="prediccion-table-wrap">
            <h3 className="prediccion-chart-title" style={{ marginTop: 8 }}>Detalle mensual</h3>
            <table className="prediccion-table">
              <thead>
                <tr>
                  <th>Mes</th>
                  {anosDisponibles.map((a) => <th key={a}>{a}</th>)}
                </tr>
              </thead>
              <tbody>
                {datosLinea.map((row, i) => (
                  <tr key={i}>
                    <td><strong>{row.mes}</strong></td>
                    {anosDisponibles.map((a) => (
                      <td key={a}>{row[a].toFixed(2)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}
    </div>
  );
};

export default PrediccionVentas;