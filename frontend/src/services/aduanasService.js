import apiClient from "./apiClient";

/* =========================
   ARANCELES
========================= */

export const getAranceles = () =>
  apiClient.get("/aduanera/aranceles/");

export const getArancelById = (id) =>
  apiClient.get(`/aduanera/aranceles/${id}/`);

export const createArancel = (data) =>
  apiClient.post("/aduanera/aranceles/", data);

export const updateArancel = (id, data) =>
  apiClient.put(`/aduanera/aranceles/${id}/`, data);

export const deleteArancel = (id) =>
  apiClient.delete(`/aduanera/aranceles/${id}/`);


/* =========================
   RESTRICCIONES
========================= */

export const getRestricciones = () =>
  apiClient.get("/aduanera/restricciones/");

export const getRestriccionById = (id) =>
  apiClient.get(`/aduanera/restricciones/${id}/`);

export const createRestriccion = (data) =>
  apiClient.post("/aduanera/restricciones/", data);

export const updateRestriccion = (id, data) =>
  apiClient.put(`/aduanera/restricciones/${id}/`, data);

export const deleteRestriccion = (id) =>
  apiClient.delete(`/aduanera/restricciones/${id}/`);


/* =========================
   ETIQUETADOS
========================= */

export const getEtiquetados = () =>
  apiClient.get("/aduanera/etiquetados/");

export const getEtiquetadoById = (id) =>
  apiClient.get(`/aduanera/etiquetados/${id}/`);

export const createEtiquetado = (data) =>
  apiClient.post("/aduanera/etiquetados/", data);

export const updateEtiquetado = (id, data) =>
  apiClient.put(`/aduanera/etiquetados/${id}/`, data);

export const deleteEtiquetado = (id) =>
  apiClient.delete(`/aduanera/etiquetados/${id}/`);


/* =========================
   FITOSANITARIOS
========================= */

export const getFitosanitarios = () =>
  apiClient.get("/aduanera/fitosanitarios/");

export const getFitosanitarioById = (id) =>
  apiClient.get(`/aduanera/fitosanitarios/${id}/`);

export const createFitosanitario = (data) =>
  apiClient.post("/aduanera/fitosanitarios/", data);

export const updateFitosanitario = (id, data) =>
  apiClient.put(`/aduanera/fitosanitarios/${id}/`, data);

export const deleteFitosanitario = (id) =>
  apiClient.delete(`/aduanera/fitosanitarios/${id}/`);