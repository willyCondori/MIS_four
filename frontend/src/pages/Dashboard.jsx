import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";

const cards = [
  {
    icon: "ti-users",
    title: "Clientes",
    desc: "Gestión completa de contactos, cuentas y relaciones comerciales activas.",
    stat: "2,847", statLabel: "Registros", status: "Activo",
  },
  {
    icon: "ti-chart-bar",
    title: "Ventas",
    desc: "Pipeline de oportunidades, forecasting y seguimiento de cierres.",
    stat: "$1.2M", statLabel: "Pipeline", status: "Activo",
  },
  {
    icon: "ti-bolt",
    title: "Automatización",
    desc: "Flujos inteligentes que eliminan tareas repetitivas y aceleran procesos.",
    stat: "48", statLabel: "Flujos activos", status: "Corriendo",
  },
  {
    icon: "ti-mail",
    title: "Campañas",
    desc: "Email marketing, seguimientos automáticos y análisis de conversión.",
    stat: "94%", statLabel: "Entregabilidad", status: "Activo",
  },
  {
    icon: "ti-report-analytics",
    title: "Reportes",
    desc: "Dashboards en tiempo real con KPIs y métricas de negocio.",
    stat: "12", statLabel: "Reportes", status: "Sincronizado",
  },
  {
    icon: "ti-settings",
    title: "Configuración",
    desc: "Integración con herramientas, permisos y personalización del workspace.",
    stat: "—", statLabel: "Sistema", status: "Estable",
  },
];

const stats = [
  { n: "2.8K+", label: "Clientes activos" },
  { n: "$1.2M", label: "Pipeline total" },
  { n: "98%",   label: "Uptime del sistema" },
];

export default function Dashboard() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <header className="dashboard-header">
        <div>
          <p className="header-eyebrow">CRM INTELLIGENCE</p>
          <h1 className="main-title">DASHBOARD</h1>
          <div className="header-accent-line" />
          <p className="main-description">
            Plataforma centralizada de gestión empresarial.
          </p>
        </div>
        <div className="stats-bar">
          {stats.map((s) => (
            <div key={s.label} className="stat-item">
              <span className="stat-n">{s.n}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </header>

      {/* SECTION LABEL */}
      <div className="section-label">
        <span className="section-label-text">MÓDULOS DEL SISTEMA</span>
        <div className="section-label-line" />
      </div>

      {/* GRID */}
      <div className="dashboard-grid">
        {cards.map((card, i) => (
          <div
            key={card.title}
            className="dashboard-card"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="dashboard-card-line" />
            <div className="dashboard-card-top">
              <div className="dashboard-icon">
                <i className={`ti ${card.icon}`} aria-hidden="true" />
              </div>
              <i className="ti ti-arrow-right dashboard-arrow" aria-hidden="true" />
            </div>
            <h3 className="dashboard-card-title">{card.title}</h3>
            <p className="dashboard-card-desc">{card.desc}</p>
            <div className="dashboard-card-footer">
              <div className="dashboard-status-row">
                <div className="dashboard-status-dot" />
                <span className="dashboard-status-text">{card.status}</span>
              </div>
              <div className="dashboard-stat-badge">
                <span className="dashboard-stat-badge-n">{card.stat}</span>
                <span className="dashboard-stat-badge-label">{card.statLabel}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}