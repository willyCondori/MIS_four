import { Outlet, NavLink } from "react-router-dom";

export default function Comercial() {
  return (
    <div className="aduanas-wrapper">

      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">MÓDULO</p>
          <h1 className="table-title">Comercial</h1>
        </div>
      </div>

      {/* PANELS */}
      <div className="aduanas-panels">

        <div className="aduanas-panel">
          <h3>Ventas</h3>
          <p>Gestión de ventas, seguimiento y control comercial.</p>

          <NavLink to="ventas" className="panel-btn">
            Entrar
          </NavLink>
        </div>

        <div className="aduanas-panel">
          <h3>Reporte por País</h3>
          <p>Analiza el rendimiento comercial por país.</p>

          <NavLink to="reporte-pais" className="panel-btn">
            Entrar
          </NavLink>
        </div>

        <div className="aduanas-panel">
          <h3>Campañas</h3>
          <p>Gestiona las campañas comerciales y su seguimiento.</p>

          <NavLink to="campanias" className="panel-btn">
            Entrar
          </NavLink>
        </div>

        <div className="aduanas-panel">
          <h3>Reporte de Campañas</h3>
          <p>Analiza el rendimiento de las campañas comerciales.</p>

          <NavLink to="campanias/reporte" className="panel-btn">
            Entrar
          </NavLink>
        </div>        
      </div>

      {/* CONTENIDO DINÁMICO */}
      <div className="aduanas-content">
        <Outlet />
      </div>

    </div>
  );
}