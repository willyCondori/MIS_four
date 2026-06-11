import { NavLink, Outlet } from "react-router-dom";

const Empresas = () => {
  return (
    <div className="aduanas-wrapper">

      {/* HEADER */}
      <div className="aduanas-table-top">
        <div>
          <p className="table-mini-label">MÓDULO</p>
          <h1 className="table-title">Empresas</h1>
        </div>
      </div>

      {/* PANELS MENU */}
      <div className="aduanas-panels">

        <div className="aduanas-panel">
          <h3>Lista de Empresas</h3>
          <p>Visualiza, busca y administra todas las empresas registradas.</p>

          <NavLink to="lista" className="panel-btn">
            Mostrar Empresas
          </NavLink>
        </div>

        <div className="aduanas-panel">
          <h3>Crear Empresa</h3>
          <p>Registra nuevas empresas dentro del sistema.</p>

          <NavLink to="crear" className="panel-btn">
            Crear Empresa
          </NavLink>
        </div>

        <div className="aduanas-panel">
          <h3>Empresas Inactivas</h3>
          <p>Gestiona empresas deshabilitadas o eliminadas lógicamente.</p>

          <NavLink to="inactivas" className="panel-btn">
            Mostrar Inactivas
          </NavLink>
        </div>

      </div>

      {/* CONTENIDO DINÁMICO */}
      <div className="aduanas-content">
        <Outlet />
      </div>

    </div>
  );
};

export default Empresas;