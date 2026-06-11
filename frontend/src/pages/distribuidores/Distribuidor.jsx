import { NavLink, Outlet } from "react-router-dom";

const Distribuidores = () => {
  return (
    <div className="aduanas-wrapper">

      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">MÓDULO</p>
          <h1 className="table-title">Distribuidores</h1>
        </div>
      </div>

      {/* NAV SELECTOR */}
      <div className="empresas-selector">

       <NavLink
        to="agentes"
        className={({ isActive }) =>
          `selector-item ${isActive ? "active" : ""}`
        }
      >
        <span className="selector-dot" />
        Agentes
      </NavLink>

      </div>

      {/* CONTENT */}
      <div className="aduanas-content">
        <Outlet />
      </div>

    </div>
  );
};

export default Distribuidores;