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

export const authAPI = {
  registro: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  obtenerUsuario: () => api.get('/auth/me'),
  actualizarPerfil: (data) => api.put('/auth/perfil', data),
};

export const profesoresAPI = {
  listar: (busqueda) => api.get('/profesores', { params: { busqueda } }),
  obtener: (id) => api.get(`/profesores/${id}`),
  crear: (data) => api.post('/profesores', data),
  obtenerTop: () => api.get('/profesores/top'),
};

export const resenasAPI = {
  listarPorProfesor: (profesorId) => api.get(`/resenas/profesor/${profesorId}`),
  crear: (data) => api.post('/resenas', data),
  reportar: (id) => api.put(`/resenas/${id}/reportar`),
};

export const adminAPI = {
  listarUsuarios: () => api.get('/admin/usuarios'),
  listarResenasReportadas: () => api.get('/admin/resenas-reportadas'),
  eliminarResena: (id) => api.delete(`/admin/resenas/${id}`),
  cambiarRol: (usuarioId, nuevoRol) => api.put(`/admin/usuarios/${usuarioId}/rol`, null, { params: { nuevo_rol: nuevoRol } }),
};

export default api;