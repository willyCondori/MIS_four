import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

import { getVentas, getReporteVentasPais, getOportunidades } from "../services/comercialService";

const VentasHistoricasDashboard = () => {
  const [ventas, setVentas] = useState([]);
  const [ventasPais, setVentasPais] = useState([]);
  const [page] = useState(1);
  const [oportunidades, setOportunidades] = useState([]);

  useEffect(() => {
    fetchVentas();
    fetchPaises();
    fetchOportunidades();
  }, []);

  const fetchOportunidades = async () => {
    try {
      const res = await getOportunidades();

      const data = Array.isArray(res.data?.results)
        ? res.data.results
        : Array.isArray(res.data)
        ? res.data
        : [];

      setOportunidades(data);
    } catch (error) {
      console.error("Error CRM:", error);
      setOportunidades([]);
    }
  };

  // =========================
  // VENTAS HISTÓRICAS (LINEA)
  // =========================
  const fetchVentas = async () => {
    try {
      const res = await getVentas(page);

      const data = Array.isArray(res.data?.results)
        ? res.data.results
        : Array.isArray(res.data)
        ? res.data
        : [];

      // Agrupar por fecha
      const agrupado = data.reduce((acc, v) => {
        const fecha = v.fecha_venta?.split("T")[0] || "sin-fecha";

        if (!acc[fecha]) acc[fecha] = 0;

        acc[fecha] += Number(v.total_venta_usd || 0);

        return acc;
      }, {});

      const chartData = Object.entries(agrupado).map(([fecha, total]) => ({
        fecha,
        total,
      }))
      .sort(
        (a, b) =>
          new Date(a.fecha) - new Date(b.fecha)
      );

      setVentas(chartData);
    } catch (error) {
      console.error("Error ventas:", error);
      setVentas([]);
    }
  };

  // =========================
  // VENTAS POR PAÍS (BARRAS)
  // =========================
  const fetchPaises = async () => {
    try {
      const res = await getReporteVentasPais();

      const formatted = Array.isArray(res.data)
        ? res.data
            .map((p) => ({
              pais: p.nombre,
              ventas: Number(p.total_vendido || 0),
            }))
            .sort((a, b) => b.ventas - a.ventas)
        : [];

      setVentasPais(formatted);
    } catch (error) {
      console.error("Error países:", error);
      setVentasPais([]);
    }
  };

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <header className="dashboard-header">
        <div>
          <p className="header-eyebrow">CRM INTELLIGENCE</p>
          <h1 className="main-title">VENTAS ANALYTICS</h1>
          <div className="header-accent-line" />
          <p className="main-description">
            Análisis de ventas históricas y distribución por país.
          </p>
        </div>
      </header>

      {/* ========================= */}
      {/* GRÁFICO 1: LINEA VENTAS */}
      {/* ========================= */}
      <div className="dashboard-grid">
        <div
          className="dashboard-card"
          style={{ width: "100%", gridColumn: "1 / -1" }}
        >
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Evolución de Ventas (USD)
          </h3>

          <p className="dashboard-card-desc">
            Comportamiento de ventas agrupadas por día.
          </p>

          <div style={{ width: "100%", height: 380 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ventas}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="fecha"
                  tick={{ fill: "#fff", fontSize: 12 }}
                />
                <YAxis tick={{ fill: "#fff" }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ========================= */}
        {/* GRÁFICO 2: BARRAS PAÍSES */}
        {/* ========================= */}
        <div
          className="dashboard-card"
          style={{ width: "100%", gridColumn: "1 / -1" }}
        >
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Ventas por País (USD)
          </h3>

          <p className="dashboard-card-desc">
            Distribución geográfica del total vendido.
          </p>

          <div style={{ width: "100%", height: 380 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ventasPais}>
                <XAxis
                  dataKey="pais"
                  tick={{ fill: "#fff", fontSize: 12 }}
                />
                <YAxis tick={{ fill: "#fff" }} />
                <Tooltip />
                <Bar dataKey="ventas" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* ========================= */}
      {/* CRM PIPELINE (KANBAN) */}
      {/* ========================= */}

      <div className="dashboard-card" style={{ width: "100%", marginTop: 20 }}>
        <div className="dashboard-card-line" />

        <h3 className="dashboard-card-title">
          CRM Pipeline de Oportunidades
        </h3>

        <p className="dashboard-card-desc">
          Distribuidores en flujo de ventas (Lead → Cerrado)
        </p>

        <div className="kanban-grid">
          {["lead", "contactado", "negociacion", "cerrado", "perdido"].map(
            (estado) => (
              <div key={estado} className="kanban-column">
                <h4>{estado.toUpperCase()}</h4>

                {oportunidades
                  .filter((o) => o.estado === estado)
                  .map((o) => (
                    <div key={o.id} className="kanban-card">
                      <p className="kanban-title">{o.titulo}</p>

                      <p className="kanban-sub">
                        {o.distribuidor?.nombre || "Distribuidor"}
                      </p>

                      <p className="kanban-value">
                        ${Number(o.monto_estimado).toLocaleString()}
                      </p>
                    </div>
                  ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default VentasHistoricasDashboard;