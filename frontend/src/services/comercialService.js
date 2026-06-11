import apiClient from "./apiClient";

// =========================
// VENTAS HISTÓRICAS
// =========================
export const getVentas = (page = 1) =>
  apiClient.get(`/comercial/ventas/?page=${page}`);

export const getVenta = (id) =>
  apiClient.get(`/comercial/ventas/${id}/`);

export const getCampanias = () =>
  apiClient.get("/comercial/campanias/");

export const getCampaniasReporte = () =>
  apiClient.get("/comercial/campanias/reporte/");

export const createCampania = (data) =>
  apiClient.post("/comercial/campanias/", data);

export const getCampaniaDetalle = (id) =>
  apiClient.get(
    `/comercial/campanias/${id}/estadisticas/`
  );

// =========================
// REPORTE POR PAÍS
// =========================
export const getReporteVentasPais = () =>
  apiClient.get("/comercial/reporte-ventas/");

export const getOportunidades = () =>
  apiClient.get("/crm/oportunidades/");