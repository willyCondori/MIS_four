import { Link, Outlet } from "react-router-dom";

const Logistica = () => {
  return (
    <div className="logistica-layout">

      <h1>Logística</h1>

      <nav>
        <Link to="exportaciones">Exportaciones</Link>
        <Link to="items">Items</Link>
        <Link to="documentos">Documentos</Link>
      </nav>

      <Outlet />

    </div>
  );
};

export default Logistica;