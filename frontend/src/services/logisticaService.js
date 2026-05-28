import api from "./apiClient";

/* =========================
   EXPORTACIONES
========================= */
const exportacionesEndpoint = "/logistica/despachos/";

export const getExportaciones = () => api.get(exportacionesEndpoint);
export const getExportacion = (id) => api.get(`${exportacionesEndpoint}${id}/`);
export const createExportacion = (data) => api.post(exportacionesEndpoint, data);
export const updateExportacion = (id, data) => api.put(`${exportacionesEndpoint}${id}/`, data);
export const deleteExportacion = (id) => api.delete(`${exportacionesEndpoint}${id}/`);

/* =========================
   ITEMS
========================= */
const itemsEndpoint = "/logistica/detalles-items/";

export const getItems = () => api.get(itemsEndpoint);
export const createItem = (data) => api.post(itemsEndpoint, data);
export const updateItem = (id, data) => api.put(`${itemsEndpoint}${id}/`, data);
export const deleteItem = (id) => api.delete(`${itemsEndpoint}${id}/`);

/* =========================
   DOCUMENTOS
========================= */
/* =========================
   DOCUMENTOS
========================= */
const documentosEndpoint = "/logistica/documentos-soporte/";

export const getDocumentos = () => api.get(documentosEndpoint);

export const getDocumento = (id) =>
  api.get(`${documentosEndpoint}${id}/`);

export const createDocumento = (data) =>
  api.post(documentosEndpoint, data);

export const updateDocumento = (id, data) =>
  api.put(`${documentosEndpoint}${id}/`, data);

export const deleteDocumento = (id) =>
  api.delete(`${documentosEndpoint}${id}/`);