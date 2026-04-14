import axios from 'axios';

// Vite uses import.meta.env instead of process.env
// Support both Vite (VITE_) and CRA (REACT_APP_) for compatibility
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || import.meta.env.REACT_APP_BACKEND_URL || '';
const API_URL = BACKEND_URL ? `${BACKEND_URL}/api` : '/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      if (window.location.pathname !== '/') {
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  registro: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  obtenerUsuario: () => api.get('/auth/me'),
  actualizarPerfil: (data) => api.put('/auth/profile', data),
};

export const profesoresAPI = {
  listar: (busqueda) => api.get('/professors', { params: { busqueda } }),
  obtener: (id) => api.get(`/professors/${id}`),
  crear: (data) => api.post('/professors', data),
  obtenerTop: () => api.get('/professors/top'),
};

export const resenasAPI = {
  listarPorProfesor: (profesorId) => api.get(`/reviews/professor/${profesorId}`),
  crear: (data) => api.post('/reviews', data),
  editar: (id, data) => api.put(`/reviews/${id}`, data),
  eliminar: (id) => api.delete(`/reviews/${id}`),
  reportar: (id, motivo) => api.post(`/reviews/${id}/report`, { motivo }),
};

export const adminAPI = {
  listarUsuarios: () => api.get('/admin/users'),
  listarResenasReportadas: () => api.get('/admin/reported-reviews'),
  aprobarReporte: (resenaId) => api.post(`/admin/reviews/${resenaId}/approve`),
  descartarReporte: (resenaId) => api.post(`/admin/reviews/${resenaId}/dismiss`),
  cambiarRol: (usuarioId, nuevoRol) => api.put(`/admin/users/${usuarioId}/role`, { nuevo_rol: nuevoRol }),
};

export default api;