import apiClient from "./apiClient";

// =========================================================
// EXPORT EXCEL - COMPLETO
// =========================================================
export const exportarExcelAnalisis = () =>
  apiClient.get("/reportes/excel/analisis/", {
    responseType: "blob",
  });

// =========================================================
// EXPORT EXCEL - INDIVIDUALES
// =========================================================
export const exportarExcelVentas = () =>
  apiClient.get("/reportes/excel/ventas/", {
    responseType: "blob",
  });

export const exportarExcelProductos = () =>
  apiClient.get("/reportes/excel/productos/", {
    responseType: "blob",
  });

export const exportarExcelPaises = () =>
  apiClient.get("/reportes/excel/paises/", {
    responseType: "blob",
  });

export const exportarExcelExportaciones = () =>
  apiClient.get("/reportes/excel/exportaciones/", {
    responseType: "blob",
  });

export const exportarExcelDistribuidores = () =>
  apiClient.get("/reportes/excel/distribuidores/", {
    responseType: "blob",
  });

export const exportarExcelSellout = () =>
  apiClient.get("/reportes/excel/sellout/", {
    responseType: "blob",
  });

export const exportarExcelAranceles = () =>
  apiClient.get("/reportes/excel/aranceles/", {
    responseType: "blob",
  });

 // =========================================================
// DESCARGAR EXCEL (UTILIDAD FRONTEND)
// =========================================================
export const descargarExcel = (response, nombreArchivo) => {
  const url = window.URL.createObjectURL(
    new Blob([response.data])
  );

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", nombreArchivo);

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);
}; 