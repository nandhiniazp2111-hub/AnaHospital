import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("ana-token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  login: (data) => api.post("/auth/login", data),
  register: (data) => api.post("/auth/register", data),
};

export const visitorService = {
  getAll: (params) => api.get("/users", { params }),
  getMine: () => api.get("/users/me"),
  update: (id, data) => api.put(`/users/${id}`, data),
  remove: (id) => api.delete(`/users/${id}`),
};

export const doctorService = {
  getAll: () => api.get("/doctors"),
  create: (data) => api.post("/doctors", data),
  update: (id, data) => api.put(`/doctors/${id}`, data),
  remove: (id) => api.delete(`/doctors/${id}`),
};

export const appointmentService = {
  getMine: () => api.get("/appointments/mine"),
  create: (data) => api.post("/appointments", data),
};

export const tokenService = {
  getMine: () => api.get("/tokens/mine"),
  getAll: () => api.get("/tokens"),
  updateStatus: (id, status) =>
    api.patch(`/tokens/${id}/status`, { status }),
};

export const analyticsService = {
  getDashboard: () => api.get("/analytics/dashboard"),
};

export const chatbotService = {
  ask: (message, language) =>
    api.post("/chatbot", { message, language }),
};

export default api;