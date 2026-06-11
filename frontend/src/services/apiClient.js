import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor de Peticiones (Request)
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  
  // Definimos las rutas que son PÚBLICAS o que NO deben enviar el token
  const publicRoutes = ["/usuarios/login/", "/usuarios/refresh/"];
  
  // Verificamos si la petición actual NO es una ruta pública
  const isPublicRoute = publicRoutes.some(route => config.url.includes(route));

  if (token && !isPublicRoute) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});

// Interceptor de Respuestas (Response)
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Si recibimos un 401 y no hemos intentado refrescar ya
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refresh = localStorage.getItem("refresh_token");

        // Llamada al endpoint de refresh
        const { data } = await axios.post(
          "http://127.0.0.1:8000/api/usuarios/refresh/",
          { refresh }
        );

        // Guardamos el nuevo access token
        localStorage.setItem("access_token", data.access);

        // Reintentamos la petición original con el nuevo token
        originalRequest.headers.Authorization = `Bearer ${data.access}`;
        return apiClient(originalRequest);
        
      } catch (refreshError) {
        // Si el refresh falla, el usuario debe iniciar sesión de nuevo
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;