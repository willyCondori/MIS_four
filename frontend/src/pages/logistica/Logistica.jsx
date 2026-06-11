import { Link, Outlet, useLocation } from "react-router-dom";

const Logistica = () => {
  const location = useLocation();

  return (
    <div className="aduanas-wrapper">

      {/* HEADER */}
      <div className="aduanas-table-top">

        <div>
          <p className="table-mini-label">MÓDULO</p>
          <h1 className="table-title">Logística</h1>
        </div>

      </div>

      {/* NAV SELECTOR (STYLE ERP) */}
      <div className="aduanas-nav">

        <Link
          to="exportaciones"
          className={`selector-item ${
            location.pathname.includes("exportaciones") ? "active" : ""
          }`}
        >
          Exportaciones
        </Link>

        <Link
          to="items"
          className={`selector-item ${
            location.pathname.includes("items") ? "active" : ""
          }`}
        >
          Items
        </Link>

        <Link
          to="documentos"
          className={`selector-item ${
            location.pathname.includes("documentos") ? "active" : ""
          }`}
        >
          Documentos
        </Link>

      </div>

      {/* CONTENT */}
      <div className="aduanas-content">
        <Outlet />
      </div>

    </div>
  );
};

export default Logistica;