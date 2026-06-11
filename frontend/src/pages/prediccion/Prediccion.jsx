import { useNavigate } from "react-router-dom";

import {
  FaBrain,
  FaChartLine,
  FaRobot,
  FaBoxes,
  FaArrowRight,
} from "react-icons/fa";

const Prediccion = () => {
  const navigate = useNavigate();

  const modules = [
    {
      title: "Entrenar Modelo",
      description:
        "Entrena nuevamente el modelo de inteligencia artificial utilizando datos históricos de ventas.",
      icon: <FaBrain />,
      path: "/prediccion/entrenar",
      stat: "ML",
      label: "Training",
    },

    {
      title: "Dashboard IA",
      description:
        "Visualiza estadísticas inteligentes, métricas predictivas y análisis comerciales.",
      icon: <FaChartLine />,
      path: "/prediccion/dashboard",
      stat: "AI",
      label: "Analytics",
    },

    {
      title: "Predicción Ventas",
      description:
        "Genera predicciones de ventas futuras mediante machine learning.",
      icon: <FaRobot />,
      path: "/prediccion/ventas",
      stat: "24/7",
      label: "Forecast",
    },

    {
      title: "Top Productos",
      description:
        "Analiza productos con mayor potencial de ventas y rendimiento.",
      icon: <FaBoxes />,
      path: "/prediccion/top-productos",
      stat: "TOP",
      label: "Products",
    },
  ];

  return (
    <div className="prediccion-container">

      {/* HEADER */}
      <div className="prediccion-header">

        <div>
          <p className="prediccion-eyebrow">
            Inteligencia Artificial
          </p>

          <h1 className="prediccion-title">
            Predicción
          </h1>

          <div className="prediccion-line"></div>

          <p className="prediccion-description">
            Plataforma avanzada de machine learning para
            análisis predictivo, reportes inteligentes y
            proyecciones comerciales en tiempo real.
          </p>
        </div>

        {/* STATS */}
        <div className="stats-bar">

          <div className="stat-item">
            <span className="stat-n">AI</span>
            <span className="stat-label">
              Machine Learning
            </span>
          </div>

          <div className="stat-item">
            <span className="stat-n">24/7</span>
            <span className="stat-label">
              Predicción
            </span>
          </div>

          <div className="stat-item">
            <span className="stat-n">ML</span>
            <span className="stat-label">
              Analytics
            </span>
          </div>

        </div>
      </div>

      {/* SECTION */}
      <div className="section-label">
        <span className="section-label-text">
          Seleccionar módulo
        </span>

        <div className="section-label-line"></div>
      </div>

      {/* GRID */}
      <div className="dashboard-grid">

        {modules.map((module, index) => (
          <div
            key={index}
            className="dashboard-card"
            style={{
              animationDelay: `${index * 0.1}s`,
            }}
            onClick={() => navigate(module.path)}
          >

            {/* TOP */}
            <div className="dashboard-card-top">

              <div className="dashboard-icon">
                {module.icon}
              </div>

              <div className="dashboard-arrow">
                <FaArrowRight />
              </div>
            </div>

            {/* TEXT */}
            <h2 className="dashboard-card-title">
              {module.title}
            </h2>

            <p className="dashboard-card-desc">
              {module.description}
            </p>

            {/* FOOTER */}
            <div className="dashboard-card-footer">

              <div className="dashboard-status-row">
                <div className="dashboard-status-dot"></div>

                <span className="dashboard-status-text">
                  Disponible
                </span>
              </div>

              <div className="dashboard-stat-badge">

                <span className="dashboard-stat-badge-n">
                  {module.stat}
                </span>

                <span className="dashboard-stat-badge-label">
                  {module.label}
                </span>

              </div>
            </div>

            <div className="dashboard-card-line"></div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Prediccion;