import axios from "axios";

// Backend URL comes from frontend/.env (REACT_APP_API_URL), with a local default
export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002/api";
export const API_ORIGIN = API_URL.replace(/\/api\/?$/, "");

const api = axios.create({ baseURL: API_URL });

// Attach the JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;

    // Expired or invalid session on a protected route: log out and go to the login page
    if (response && response.status === 401 && !error.config.url.startsWith("/auth/")) {
      localStorage.removeItem("token");
      window.location.href = "/login";
      return new Promise(() => {}); // stop further handling while redirecting
    }

    // Task API errors carry { success: false, msg } - pass them to the component like before
    if (response && response.data && response.data.success === false) {
      return response;
    }

    return Promise.reject(error);
  }
);

// Builds a full URL for an uploaded task image
export const imageUrl = (path) => (path && path.startsWith("/uploads/") ? `${API_ORIGIN}${path}` : path);

export default api;
