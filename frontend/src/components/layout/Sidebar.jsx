import { useNavigate, useLocation } from "react-router-dom";
import {
  FaBars,
  FaBuilding,
  FaTruck,
  FaBox,
  FaMapMarkedAlt,
  FaChartLine,
  FaGlobe,
  FaFileExport,
  FaRobot,
  FaFileInvoice,
  FaUsers,
} from "react-icons/fa";

const ROLES = {
  ADMINISTRADOR: "Administrador",
  GERENTE: "Gerente",
  OPERADOR: "Operador",
};

<<<<<<< HEAD
const modules = [
  {
    title: "Dashboard",
    icon: <FaBars />,
    path: "/dashboard",
    roles: [ROLES.ADMINISTRADOR, ROLES.GERENTE, ROLES.OPERADOR],
  },

  {
    title: "Empresas",
    icon: <FaBuilding />,
    path: "/empresas",
    roles: [ROLES.ADMINISTRADOR, ROLES.GERENTE],
  },
  {
    title: "Distribuidores",
    icon: <FaUsers />,
    path: "/distribuidores",
    roles: [ROLES.ADMINISTRADOR, ROLES.GERENTE],
  },
  {
    title: "Productos",
    icon: <FaBox />,
    path: "/productos",
    roles: [ROLES.ADMINISTRADOR, ROLES.GERENTE],
  },
  {
    title: "Comercial",
    icon: <FaChartLine />,
    path: "/comercial",
    roles: [ROLES.ADMINISTRADOR, ROLES.GERENTE],
  },

  // OPERADOR
  {
    title: "Aduanas",
    icon: <FaFileInvoice />,
    path: "/aduanas",
    roles: [ROLES.OPERADOR],
  },
  {
    title: "Logística",
    icon: <FaTruck />,
    path: "/logistica",
    roles: [ROLES.OPERADOR],
  },
  {
    title: "Geográfico",
    icon: <FaMapMarkedAlt />,
    path: "/geografico",
    roles: [ROLES.OPERADOR],
  },

  {
    title: "Motor IA",
    icon: <FaRobot />,
    path: "/Prediccion",
    roles: [ROLES.ADMINISTRADOR, ROLES.GERENTE],
  },
  {
    title: "Reportes",
    icon: <FaFileExport />,
    path: "/reportes",
    roles: [ROLES.ADMINISTRADOR, ROLES.GERENTE],
  },
  {
    title: "Mapa Global",
    icon: <FaGlobe />,
    path: "/geografico/mapa",
    roles: [ROLES.ADMINISTRADOR, ROLES.GERENTE],
  },
=======
  { title: "Empresas",       icon: <FaBuilding />,    path: "/empresas" },
  { title: "Distribuidores", icon: <FaUsers />,        path: "/distribuidores" },
  { title: "Productos",      icon: <FaBox />,          path: "/productos" },
  { title: "Logística",      icon: <FaTruck />,        path: "/logistica" },
  { title: "Geográfico",     icon: <FaMapMarkedAlt />, path: "/geografico" },
  { title: "Comercial",      icon: <FaChartLine />,    path: "/comercial" },
  { title: "Aduanas",        icon: <FaFileInvoice />,  path: "/aduanas" },
  { title: "Motor IA",       icon: <FaRobot />,        path: "/Prediccion" },
  { title: "Reportes",       icon: <FaFileExport />,   path: "/reportes" },
>>>>>>> versionFinal
];

export default function Sidebar({ open, setOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔥 usuario seguro
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  // 🔥 FIX REAL: rol viene como objeto { rol: "Administrador" }
  const rol = usuario?.rol?.rol || "";

  // 🔥 filtro seguro (evita crash si rol vacío)
  const modulosVisibles = modules.filter((modulo) => {
    if (!modulo.roles) return true;
    if (!rol) return false;
    return modulo.roles.includes(rol);
  });

  console.log("USUARIO:", usuario);
  console.log("ROL:", rol);
  console.log("MODULOS VISIBLES:", modulosVisibles);

  return (
    <div className={`sidebar ${open ? "open" : "collapsed"}`}>
      {/* TOP */}
      <div className="sidebar-top">
        <div className={`sidebar-logo ${open ? "visible" : "hidden"}`}>
          <span className="sidebar-logo-main">CRM</span>
          <span className="sidebar-logo-sub">INTELLIGENCE</span>
        </div>

        <button
          className="sidebar-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle sidebar"
        >
          <FaBars />
        </button>
      </div>

      {/* DIVIDER */}
      <div className="sidebar-divider" />

      {/* MENU */}
      <nav className="sidebar-menu">
        {modulosVisibles.map((m, i) => {
          const isActive = location.pathname === m.path;

          return (
            <div
              key={i}
              className={`sidebar-item ${isActive ? "active" : ""}`}
              onClick={() => navigate(m.path)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && navigate(m.path)}
            >
              <div className="sidebar-item-indicator" />
              <div className="sidebar-item-icon">{m.icon}</div>

              {open && (
                <span className="sidebar-item-text">{m.title}</span>
              )}

              {open && isActive && (
                <div className="sidebar-item-dot" />
              )}
            </div>
          );
        })}
      </nav>

      {/* BOTTOM */}
      {open && (
        <div className="sidebar-bottom">
          <span className="sidebar-bottom-text">PHUSION PROJECTS</span>
          <div className="sidebar-bottom-line" />
        </div>
      )}
    </div>
  );
}