import apiClient from "./apiClient";

// ENTRENAR MODELO
export const entrenarModelo = () =>
  apiClient.post("/ml/train/ventas/");

// PREDECIR VENTAS
export const predecirVentas = (data) =>
  apiClient.post("/ml/predict/ventas/", data);

// DASHBOARD REPORT
export const obtenerReporteDashboard = () =>
  apiClient.get("/ml/dashboard/report/");

// TOP PRODUCTOS (REPORTE)
export const obtenerReporteTopProductos = () =>
  apiClient.post("/ml/predict/top-productos/");