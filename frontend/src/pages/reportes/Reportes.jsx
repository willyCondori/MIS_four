import React from "react";

import {
  exportarExcelAnalisis,
  exportarExcelVentas,
  exportarExcelProductos,
  exportarExcelPaises,
  exportarExcelExportaciones,
  exportarExcelDistribuidores,
  exportarExcelSellout,
  exportarExcelAranceles,
  descargarExcel,
} from "../../services/reporte";

const ReportesDashboard = () => {
  const download = async (fn, name) => {
    const res = await fn();
    descargarExcel(res, name);
  };

  const cards = [
    {
      title: "Reporte Completo",
      desc: "Exporta todas las hojas en un solo Excel (BI completo).",
      icon: "📊",
      action: () => download(exportarExcelAnalisis, "crm_completo.xlsx"),
      stat: "7 hojas",
    },
    {
      title: "Ventas",
      desc: "Histórico de ventas con productos y distribuidores.",
      icon: "💰",
      action: () => download(exportarExcelVentas, "ventas.xlsx"),
      stat: "ventas",
    },
    {
      title: "Productos",
      desc: "Catálogo completo de productos activos.",
      icon: "📦",
      action: () => download(exportarExcelProductos, "productos.xlsx"),
      stat: "stock",
    },
    {
      title: "Países",
      desc: "Información geográfica y acuerdos comerciales.",
      icon: "🌍",
      action: () => download(exportarExcelPaises, "paises.xlsx"),
      stat: "geo",
    },
    {
      title: "Exportaciones",
      desc: "Movimientos de exportación y logística.",
      icon: "🚢",
      action: () => download(exportarExcelExportaciones, "exportaciones.xlsx"),
      stat: "log",
    },
    {
      title: "Distribuidores",
      desc: "Red de distribución y canales activos.",
      icon: "🏢",
      action: () => download(exportarExcelDistribuidores, "distribuidores.xlsx"),
      stat: "red",
    },
    {
      title: "SellOut",
      desc: "Ventas en punto final (retail).",
      icon: "📉",
      action: () => download(exportarExcelSellout, "sellout.xlsx"),
      stat: "retail",
    },
    {
      title: "Aranceles",
      desc: "Impuestos y regulaciones aduaneras.",
      icon: "⚖️",
      action: () => download(exportarExcelAranceles, "aranceles.xlsx"),
      stat: "tax",
    },
  ];

  return (
    <div className="main-content">
      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <p className="header-eyebrow">CRM ANALYTICS</p>
          <h1 className="main-title">REPORTES</h1>
          <div className="header-accent-line" />
          <p className="main-description">
            Exporta y analiza datos del sistema CRM en formato Excel para BI y predicción.
          </p>
        </div>
      </div>

      {/* SECTION LABEL */}
      <div className="section-label">
        <span className="section-label-text">EXPORTACIONES</span>
        <div className="section-label-line" />
      </div>

      {/* GRID */}
      <div className="dashboard-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            className="dashboard-card"
            onClick={card.action}
          >
            <div className="dashboard-card-top">
              <div className="dashboard-icon">{card.icon}</div>
              <div className="dashboard-arrow">→</div>
            </div>

            <h2 className="dashboard-card-title">{card.title}</h2>
            <p className="dashboard-card-desc">{card.desc}</p>

            <div className="dashboard-card-footer">
              <div className="dashboard-status-row">
                <div className="dashboard-status-dot" />
                <span className="dashboard-status-text">LISTO</span>
              </div>

              <div className="dashboard-stat-badge">
                <span className="dashboard-stat-badge-n">{card.stat}</span>
                <span className="dashboard-stat-badge-label">DATA</span>
              </div>
            </div>

            <div className="dashboard-card-line" />
          </div>
        ))}
      </div>

    </div>
  );
};

export default ReportesDashboard;