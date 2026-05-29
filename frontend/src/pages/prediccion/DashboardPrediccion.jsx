import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { obtenerReporteDashboard } from "../../services/iaServices";

const COLORS = [
  "#4f8ef7", "#a78bfa", "#34d399", "#f59e0b",
  "#f87171", "#38bdf8", "#fb7185", "#a3e635",
  "#e879f9", "#2dd4bf",
];

const DashboardPrediccion = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await obtenerReporteDashboard();
      setData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const totalUnidades = data?.ventas_por_anio?.reduce(
    (s, v) => s + v.cantidad_unidades, 0
  ) || 0;

  const totalProductos = data?.top_productos?.length || 0;
  const totalPaises    = data?.top_paises?.length || 0;

  // Acortar nombre producto para el gráfico
  const productosChart = data?.top_productos?.map((p) => ({
    nombre: p.producto__nombre.length > 18
      ? p.producto__nombre.slice(0, 18) + "…"
      : p.producto__nombre,
    unidades: p.cantidad_unidades,
  })) || [];

  const paisesChart = data?.top_paises?.map((p) => ({
    name: p.distribuidor__pais__nombre,
    value: p.cantidad_unidades,
  })) || [];

  const ventasAnioChart = data?.ventas_por_anio?.map((v) => ({
    anio: String(v.anio),
    unidades: v.cantidad_unidades,
  })) || [];

  return (
    <div className="prediccion-container">

      {/* HEADER */}
      <div className="prediccion-header">
        <div>
          <p className="prediccion-eyebrow">Inteligencia Artificial</p>
          <h1 className="prediccion-title">Dashboard IA</h1>
          <div className="prediccion-line"></div>
          <p className="prediccion-description">
            Visualización avanzada de estadísticas,
            métricas predictivas y comportamiento
            comercial mediante machine learning.
          </p>
        </div>

        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-n">
              {totalUnidades.toLocaleString()}
            </span>
            <span className="stat-label">Unidades</span>
          </div>
          <div className="stat-item">
            <span className="stat-n">{totalProductos}</span>
            <span className="stat-label">Top Productos</span>
          </div>
          <div className="stat-item">
            <span className="stat-n">{totalPaises}</span>
            <span className="stat-label">Países</span>
          </div>
        </div>
      </div>

      {loading && (
        <p style={{ opacity: 0.6, marginBottom: "2rem" }}>
          Cargando datos...
        </p>
      )}

      {data && (
        <>
          {/* ── VENTAS POR AÑO ── */}
          <div className="section-label" style={{ marginTop: "2rem" }}>
            <span className="section-label-text">Ventas por Año</span>
            <div className="section-label-line"></div>
          </div>

          <div className="dashboard-card" style={{ maxWidth: "100%", marginBottom: "2rem" }}>
            <h2 className="dashboard-card-title">Unidades vendidas por año</h2>
            <p className="dashboard-card-desc">
              Comparativa de cantidad de unidades vendidas por año registradas en el sistema.
            </p>
            <div style={{ width: "100%", height: 260, marginTop: "1.25rem" }}>
              <ResponsiveContainer>
                <BarChart data={ventasAnioChart} barSize={48}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" />
                  <XAxis dataKey="anio" tick={{ fontSize: 13, fill: "#aaa" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#aaa" }}
                    tickFormatter={(v) => (v / 1_000_000).toFixed(1) + "M"} />
                  <Tooltip
                    formatter={(v) => [v.toLocaleString(), "Unidades"]}
                    contentStyle={{
                      background: "rgba(20,20,30,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 8,
                      fontSize: 13,
                      color: "#fff",
                    }}
                    itemStyle={{ color: "#fff" }} 
                    labelStyle={{ color: "#aaa" }}
                  />
                  <Bar dataKey="unidades" radius={[6, 6, 0, 0]}>
                    {ventasAnioChart.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="dashboard-card-line"></div>
          </div>

          {/* ── TOP PRODUCTOS ── */}
          <div className="section-label">
            <span className="section-label-text">Top Productos</span>
            <div className="section-label-line"></div>
          </div>

          <div className="dashboard-card" style={{ maxWidth: "100%", marginBottom: "2rem" }}>
            <h2 className="dashboard-card-title">Productos con más unidades vendidas</h2>
            <p className="dashboard-card-desc">
              Los 10 productos de mayor volumen de ventas según datos históricos.
            </p>
            <div style={{ width: "100%", height: 320, marginTop: "1.25rem" }}>
              <ResponsiveContainer>
                <BarChart data={productosChart} layout="vertical" barSize={18}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: "#aaa" }}
                    tickFormatter={(v) => v.toLocaleString()} />
                  <YAxis type="category" dataKey="nombre"
                    width={160} tick={{ fontSize: 11, fill: "#ccc" }} />
                  <Tooltip
                    formatter={(v) => [v.toLocaleString(), "Unidades"]}
                    contentStyle={{
                      background: "rgba(20,20,30,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 8,
                      fontSize: 13,
                      color: "#fff",
                    }}
                    itemStyle={{ color: "#fff" }} 
                    labelStyle={{ color: "#aaa" }}
                  />
                  <Bar dataKey="unidades" radius={[0, 6, 6, 0]}>
                    {productosChart.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="dashboard-card-line"></div>
          </div>

          {/* ── TOP PAÍSES ── */}
          <div className="section-label">
            <span className="section-label-text">Top Países</span>
            <div className="section-label-line"></div>
          </div>

          <div
            className="dashboard-card"
            style={{
              maxWidth: "100%",
              marginBottom: "2rem",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "2rem",
              alignItems: "center",
            }}
          >
            {/* PIE */}
            <div>
              <h2 className="dashboard-card-title">Distribución por País</h2>
              <p className="dashboard-card-desc">
                Participación de cada país en el total de unidades vendidas.
              </p>
              <div style={{ width: "100%", height: 280, marginTop: "1rem" }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={paisesChart}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={110}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {paisesChart.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(v) => [v.toLocaleString(), "Unidades"]}
                      contentStyle={{
                        background: "rgba(20,20,30,0.95)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 8,
                        fontSize: 13,
                        color: "#fff",
                      }}
                      itemStyle={{ color: "#fff" }} 
                      labelStyle={{ color: "#ffff" }}                      
                    />
                    <Legend
                      formatter={(value) => (
                        <span style={{ fontSize: 12, color: "#ccc" }}>{value}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* TABLA RANKING */}
            <div>
              <h2 className="dashboard-card-title">Ranking Países</h2>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem", marginTop: "1rem" }}>
                <thead>
                  <tr>
                    <th style={thStyle}>#</th>
                    <th style={thStyle}>País</th>
                    <th style={{ ...thStyle, textAlign: "right" }}>Unidades</th>
                  </tr>
                </thead>
                <tbody>
                  {data.top_paises.map((p, i) => (
                    <tr key={i}>
                      <td style={tdStyle}>
                        <span style={{
                          display: "inline-block",
                          width: 22, height: 22,
                          borderRadius: "50%",
                          background: COLORS[i % COLORS.length],
                          lineHeight: "22px",
                          textAlign: "center",
                          fontSize: 11,
                          fontWeight: 700,
                          color: "#fff",
                        }}>
                          {i + 1}
                        </span>
                      </td>
                      <td style={tdStyle}>{p.distribuidor__pais__nombre}</td>
                      <td style={{ ...tdStyle, textAlign: "right", fontWeight: 600, color: "#000000", }}>
                        {p.cantidad_unidades.toLocaleString()}
                        
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="dashboard-card-line" style={{ gridColumn: "1 / -1" }}></div>
          </div>
        </>
      )}
    </div>
  );
};

const thStyle = {
  padding: "0.4rem 0.6rem",
  textAlign: "left",
  fontSize: "0.7rem",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#888",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
};

const tdStyle = {
  padding: "0.5rem 0.6rem",
  borderBottom: "1px solid rgba(255,255,255,0.05)",
  color: "inherit",
};

export default DashboardPrediccion;