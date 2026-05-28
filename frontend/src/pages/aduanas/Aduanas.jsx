import { Outlet, NavLink } from "react-router-dom";

export default function Aduanas() {
  return (
    <div className="aduanas-wrapper">

      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">MÓDULO</p>
          <h1 className="table-title">Aduanas</h1>
        </div>
      </div>

      {/* PANELS */}
      <div className="aduanas-panels">

        {/* ARANCELES */}
        <div className="aduanas-panel">
          <h3>Aranceles</h3>
          <p>Gestión de aranceles aduaneros con listado, creación y edición.</p>

          <NavLink to="aranceles" className="panel-btn">
            Entrar
          </NavLink>
        </div>

        {/* RESTRICCIONES */}
        <div className="aduanas-panel">
          <h3>Restricciones</h3>
          <p>Control de restricciones de importación y exportación por HS Code.</p>

          <NavLink to="restricciones" className="panel-btn">
            Entrar
          </NavLink>
        </div>

        {/* ETIQUETADOS */}
        <div className="aduanas-panel">
          <h3>Etiquetados</h3>
          <p>Normativas de etiquetado obligatorio para productos importados.</p>

          <NavLink to="etiquetados" className="panel-btn">
            Entrar
          </NavLink>
        </div>

        {/* FITOSANITARIOS */}
        <div className="aduanas-panel">
          <h3>Fitosanitarios</h3>
          <p>Regulaciones fitosanitarias con control de costos, plazos y estado.</p>

          <NavLink to="fitosanitarios" className="panel-btn">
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