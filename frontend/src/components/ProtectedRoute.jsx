import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, roles }) {
  const token = localStorage.getItem("access_token");
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  const rol = usuario?.rol;

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (roles && !roles.includes(rol)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}