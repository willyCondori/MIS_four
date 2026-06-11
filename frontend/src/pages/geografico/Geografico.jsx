import { NavLink, Outlet } from "react-router-dom";

const Geografico = () => {
  return (
    <div className="aduanas-wrapper">

      {/* HEADER */}
      <div className="aduanas-table-top">

        <div>
          <p className="table-mini-label">MÓDULO</p>
          <h1 className="table-title">Geográfico</h1>
        </div>

      </div>

      {/* NAV SELECTOR ERP */}
      <div className="aduanas-nav">

        <NavLink
          to="lista"
          className={({ isActive }) =>
            isActive ? "selector-item active" : "selector-item"
          }
        >
          Países
        </NavLink>

        <NavLink
          to="crear"
          className={({ isActive }) =>
            isActive ? "selector-item active" : "selector-item"
          }
        >
          Crear País
        </NavLink>

        <NavLink
          to="inactivos"
          className={({ isActive }) =>
            isActive ? "selector-item active" : "selector-item"
          }
        >
          Inactivos
        </NavLink>

      </div>

      {/* CONTENT */}
      <div className="aduanas-content">
        <Outlet />
      </div>

    </div>
  );
};

export default Geografico;