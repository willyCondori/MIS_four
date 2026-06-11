import apiClient from "./apiClient";

export const login = async (email, password) => {
  const response = await apiClient.post("/usuarios/login/", {
    email,
    password,
  });

  return response.data;
};

export const refreshToken = async () => {
  const refresh = localStorage.getItem("refresh_token");

  const response = await apiClient.post("/usuarios/refresh/", {
    refresh,
  });

  return response.data;
};