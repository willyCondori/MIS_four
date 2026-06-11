import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { getCampaniaDetalle } from "../../services/comercialService";

export default function CampaniaDetalle() {
  const { id } = useParams();

  const [campania, setCampania] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await getCampaniaDetalle(id);
      setCampania(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!campania) {
    return <h2>Cargando...</h2>;
  }

  const chartData = [
    {
      nombre: "Campaña",
      objetivo: Number(campania.objetivo || 0),
      ventas: Number(campania.ventas_reales || 0),
    },
  ];

  const porcentaje = Math.min(
    Number(campania.porcentaje_cumplimiento || 0),
    100
  );

  const hoy = new Date();

  const finalizada =
    campania.fecha_fin &&
    new Date(campania.fecha_fin) < hoy;

  return (
    <div className="main-content">
      {/* HEADER */}

      <header className="dashboard-header">
        <div>
          <p className="header-eyebrow">
            CRM CAMPAIGNS
          </p>

          <h1 className="main-title">
            ESTADÍSTICAS
          </h1>

          <div className="header-accent-line" />

          <p className="main-description">
            Seguimiento y rendimiento individual de la campaña.
          </p>
        </div>

        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-n">
              {campania.porcentaje_cumplimiento?.toFixed(0)}%
            </span>
            <span className="stat-label">
              Cumplimiento
            </span>
          </div>

          <div className="stat-item">
            <span className="stat-n">
              {campania.cumplido ? "SI" : "NO"}
            </span>
            <span className="stat-label">
              Objetivo
            </span>
          </div>
        </div>
      </header>

      {/* KPIS */}

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Objetivo
          </h3>

          <p className="dashboard-card-desc">
            ${Number(campania.objetivo).toLocaleString()}
          </p>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Ventas Reales
          </h3>

          <p className="dashboard-card-desc">
            $
            {Number(
              campania.ventas_reales
            ).toLocaleString()}
          </p>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Diferencia
          </h3>

          <p className="dashboard-card-desc">
            $
            {Number(
              campania.diferencia
            ).toLocaleString()}
          </p>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Estado
          </h3>

          <p className="dashboard-card-desc">
            {campania.cumplido
              ? "✅ Cumplida"
              : "❌ No Cumplida"}
          </p>
        </div>
      </div>

      <br />

      {/* GRAFICO */}

      <div
        className="dashboard-card"
        style={{
          width: "100%",
        }}
      >
        <div className="dashboard-card-line" />

        <h3 className="dashboard-card-title">
          Objetivo vs Ventas Reales
        </h3>

        <p className="dashboard-card-desc">
          Comparación del objetivo establecido y
          las ventas alcanzadas.
        </p>

        <div
          style={{
            width: "100%",
            height: 400,
            marginTop: 20,
          }}
        >
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="nombre" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="objetivo"
                name="Objetivo"
                fill="#185FA5"
              />

              <Bar
                dataKey="ventas"
                name="Ventas"
                fill="#3B6D11"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <br />

      {/* PROGRESO */}

      <div className="dashboard-card">
        <div className="dashboard-card-line" />

        <h3 className="dashboard-card-title">
          Progreso de Cumplimiento
        </h3>

        <p className="dashboard-card-desc">
          Avance respecto al objetivo de ventas.
        </p>

        <div
          style={{
            width: "100%",
            height: 40,
            background: "#D3D1C7",
            marginTop: 25,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${porcentaje}%`,
              height: "100%",
              background:
                porcentaje >= 100
                  ? "#3B6D11"
                  : "#185FA5",
              transition: "0.5s",
            }}
          />
        </div>

        <h2
          style={{
            marginTop: 15,
          }}
        >
          {campania.porcentaje_cumplimiento?.toFixed(
            2
          )}
          %
        </h2>
      </div>

      <br />

      {/* ESTADO TEMPORAL */}

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Fecha Inicio
          </h3>

          <p className="dashboard-card-desc">
            {campania.fecha_inicio}
          </p>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Fecha Fin
          </h3>

          <p className="dashboard-card-desc">
            {campania.fecha_fin}
          </p>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Estado Temporal
          </h3>

          <p className="dashboard-card-desc">
            {finalizada
              ? "⛔ Finalizada"
              : "🟢 En Ejecución"}
          </p>
        </div>
      </div>
      <br />

      {/* ANALISIS DE RESULTADOS */}

      <div className="dashboard-grid">

        {/* OBJETIVO RECUPERACION */}

        {!campania.cumplido && (
          <div className="dashboard-card">
            <div className="dashboard-card-line" />

            <h3 className="dashboard-card-title">
              Objetivo de Recuperación
            </h3>

            <p className="dashboard-card-desc">
              Monto faltante para alcanzar la meta.
            </p>

            <h2
              style={{
                marginTop: 15,
                color: "#185FA5",
              }}
            >
              $
              {Number(
                campania.objetivo_recuperacion || 0
              ).toLocaleString()}
            </h2>
          </div>
        )}

        {/* CONCLUSION */}

        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Conclusión
          </h3>

          <p
            className="dashboard-card-desc"
            style={{
              lineHeight: 1.8,
            }}
          >
            {campania.conclusion}
          </p>
        </div>
        </div>

        {/* PLAN DE ACCION */}

        <div className="dashboard-card">
          <div className="dashboard-card-line" />

          <h3 className="dashboard-card-title">
            Plan de Acción
          </h3>

          <p className="dashboard-card-desc">
            Recomendaciones para mejorar los resultados.
          </p>

          <div
            style={{
              marginTop: 20,
            }}
          >
            {campania.acciones_recomendadas?.map(
              (accion, index) => (
                <div
                  key={index}
                  style={{
                    padding: "12px",
                    marginBottom: "10px",
                    background: "#F5F4F0",
                    borderLeft: "4px solid #3B6D11",
                  }}
                >
                  ✓ {accion}
                </div>
              )
            )}
          </div>
        </div>

      {/* FACTORES */}

      <div className="dashboard-card">
        <div className="dashboard-card-line" />

        <h3 className="dashboard-card-title">
          Factores Detectados
        </h3>

        <p className="dashboard-card-desc">
          Posibles causas del resultado obtenido.
        </p>

        <div
          style={{
            marginTop: 20,
          }}
        >
          {campania.factores?.length > 0 ? (
            campania.factores.map((factor, index) => (
              <div
                key={index}
                style={{
                  padding: "12px",
                  marginBottom: "10px",
                  background: "#F5F4F0",
                  borderLeft: "4px solid #185FA5",
                }}
              >
                {factor}
              </div>
            ))
          ) : (
            <p>No existen factores registrados.</p>
          )}
        </div>
      </div>
    </div>
  );
}