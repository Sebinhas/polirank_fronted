import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI, profesoresAPI } from '../lib/api';
import GlassCard from '../components/GlassCard';
import ReviewCard from '../components/ReviewCard';
import Footer from '../components/Footer';
import { generarAvatarConIniciales } from '../lib/utils';
import { ArrowLeft, UserPlus, Shield, ShieldOff, Search, AlertTriangle, CheckCircle, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';
import Spinner from '../components/Spinner';

export const Admin = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState('usuarios');
  const [usuarios, setUsuarios] = useState([]);
  const [resenasReportadas, setResenasReportadas] = useState([]);
  const [mostrarFormProfesor, setMostrarFormProfesor] = useState(false);
  const [nuevoProfesor, setNuevoProfesor] = useState({
    nombre: '',
    materia_principal: '',
    facultad: '',
  });
  const [cargando, setCargando] = useState(false);
  const [busquedaUsuarios, setBusquedaUsuarios] = useState('');

  useEffect(() => {
    cargarDatos();
  }, [tab]);

  const cargarDatos = async () => {
    try {
      if (tab === 'usuarios') {
        const response = await adminAPI.listarUsuarios();
        setUsuarios(response.data);
      } else if (tab === 'reportes') {
        const response = await adminAPI.listarResenasReportadas();
        setResenasReportadas(response.data);
      }
    } catch (error) {
      toast.error('Error al cargar datos');
    }
  };

  const handleCrearProfesor = async (e) => {
    e.preventDefault();
    setCargando(true);

    try {
      // Generar avatar con iniciales del nombre del profesor
      const foto_url = generarAvatarConIniciales(nuevoProfesor.nombre);
      await profesoresAPI.crear({ ...nuevoProfesor, foto_url });
      toast.success('Profesor creado exitosamente');
      setMostrarFormProfesor(false);
      setNuevoProfesor({ nombre: '', materia_principal: '', facultad: '' });
    } catch (error) {
      toast.error('Error al crear profesor');
    } finally {
      setCargando(false);
    }
  };

  const [expandedReportes, setExpandedReportes] = useState({});
  const [confirmAction, setConfirmAction] = useState(null);

  const toggleExpandReportes = (resenaId) => {
    setExpandedReportes((prev) => ({ ...prev, [resenaId]: !prev[resenaId] }));
  };

  const handleAprobarReporte = async (resenaId) => {
    try {
      await adminAPI.aprobarReporte(resenaId);
      toast.success('Reporte aprobado: reseña eliminada y strike aplicado');
      setConfirmAction(null);
      cargarDatos();
    } catch (error) {
      toast.error('Error al aprobar reporte');
    }
  };

  const handleDescartarReporte = async (resenaId) => {
    try {
      await adminAPI.descartarReporte(resenaId);
      toast.success('Reportes descartados: la reseña permanece publicada');
      setConfirmAction(null);
      cargarDatos();
    } catch (error) {
      toast.error('Error al descartar reporte');
    }
  };

  const handleCambiarRol = async (usuarioId, nuevoRol) => {
    try {
      await adminAPI.cambiarRol(usuarioId, nuevoRol);
      toast.success(`Rol cambiado a ${nuevoRol}`);
      cargarDatos();
    } catch (error) {
      toast.error('Error al cambiar rol');
    }
  };

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="background-glow animated-glow">
        <div className="ambient-glow" />
        <div className="accent-glow" />
        <div className="flicker-orb flicker-orb-1" />
      </div>
      <div className="noise-texture" />

      <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        <button
          onClick={() => navigate('/home')}
          className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
          data-testid="back-btn"
        >
          <ArrowLeft size={20} />
          Volver al Inicio
        </button>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8" data-testid="admin-title">
          Panel de Administración
        </h1>

        <div className="flex gap-4 mb-8 flex-wrap">
          <button
            onClick={() => setTab('usuarios')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              tab === 'usuarios'
                ? 'bg-poli-yellow text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
            data-testid="tab-usuarios"
          >
            Usuarios
          </button>
          <button
            onClick={() => setTab('reportes')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              tab === 'reportes'
                ? 'bg-poli-yellow text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
            data-testid="tab-reportes"
          >
            Reseñas Reportadas
          </button>
          <button
            onClick={() => setTab('profesores')}
            className={`px-6 py-3 rounded-full font-medium transition-all ${
              tab === 'profesores'
                ? 'bg-poli-yellow text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
            data-testid="tab-profesores"
          >
            Crear Profesor
          </button>
        </div>

        {tab === 'usuarios' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-white">
                Usuarios Registrados <span className="text-white/60 font-normal text-lg">({usuarios.length})</span>
              </h2>
            </div>
            
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                <input
                  type="text"
                  value={busquedaUsuarios}
                  onChange={(e) => setBusquedaUsuarios(e.target.value)}
                  placeholder="Buscar por nombre o email..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/10 bg-black/20 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50"
                  data-testid="search-usuarios"
                />
              </div>
            </div>

            {usuarios
              .filter((usuario) => {
                const busqueda = busquedaUsuarios.toLowerCase();
                return (
                  usuario.nombre?.toLowerCase().includes(busqueda) ||
                  usuario.email?.toLowerCase().includes(busqueda)
                );
              })
              .map((usuario) => (
                <div key={usuario.id} className="py-2">
                  <GlassCard className="p-6" hover={false}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="text-white font-medium" data-testid={`usuario-${usuario.id}`}>
                            {usuario.nombre}
                          </p>
                          {(usuario.strikes || usuario.strikes_count || 0) > 0 && (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-medium">
                              <AlertTriangle size={14} />
                              {usuario.strikes || usuario.strikes_count || 0} strike{(usuario.strikes || usuario.strikes_count || 0) !== 1 ? 's' : ''}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-white/60">{usuario.email}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <p className="text-xs text-white/40">
                            Rol: <span className="text-poli-yellow">{usuario.rol}</span>
                          </p>
                          <p className="text-xs text-white/40">
                            Strikes: <span className={usuario.strikes || usuario.strikes_count ? 'text-red-400' : 'text-white/60'}>
                              {usuario.strikes || usuario.strikes_count || 0}
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {usuario.rol === 'estudiante' ? (
                          <button
                            onClick={() => handleCambiarRol(usuario.id, 'admin')}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-poli-green text-white text-sm font-medium hover:bg-poli-leaf transition-colors"
                            data-testid={`promover-${usuario.id}`}
                          >
                            <Shield size={16} />
                            Hacer Admin
                          </button>
                        ) : (
                          <button
                            onClick={() => handleCambiarRol(usuario.id, 'estudiante')}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
                            data-testid={`degradar-${usuario.id}`}
                          >
                            <ShieldOff size={16} />
                            Quitar Admin
                          </button>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                </div>
              ))}
            
            {usuarios.filter((usuario) => {
              const busqueda = busquedaUsuarios.toLowerCase();
              return (
                usuario.nombre?.toLowerCase().includes(busqueda) ||
                usuario.email?.toLowerCase().includes(busqueda)
              );
            }).length === 0 && (
              <GlassCard className="p-8 text-center" hover={false}>
                <p className="text-white/60">
                  {busquedaUsuarios ? 'No se encontraron usuarios' : 'No hay usuarios registrados'}
                </p>
              </GlassCard>
            )}
          </div>
        )}

        {tab === 'reportes' && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">
              Reseñas Reportadas <span className="text-white/60 font-normal text-lg">({resenasReportadas.length})</span>
            </h2>
            {resenasReportadas.length === 0 ? (
              <GlassCard className="p-8 text-center" hover={false}>
                <p className="text-white/60">No hay reseñas reportadas</p>
              </GlassCard>
            ) : (
              <div className="flex flex-col gap-6">
                {[...resenasReportadas]
                  .sort((a, b) => (b.total_reportes || 0) - (a.total_reportes || 0))
                  .map((resena) => (
                    <div key={resena.id} className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-4 sm:p-6">
                      {/* Resena */}
                      <ReviewCard resena={resena} />

                      {/* Info de reportes */}
                      <div className="mt-5 pt-5 border-t border-white/10 flex flex-col gap-4">
                        {/* Badge + expandir */}
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/20 text-red-400 text-xs sm:text-sm font-medium">
                            <AlertTriangle size={14} />
                            {resena.total_reportes || 1} reporte{(resena.total_reportes || 1) !== 1 ? 's' : ''}
                          </span>

                          {resena.reportes && resena.reportes.length > 0 && (
                            <button
                              onClick={() => toggleExpandReportes(resena.id)}
                              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/50 hover:text-white transition-colors"
                            >
                              {expandedReportes[resena.id] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                              {expandedReportes[resena.id] ? 'Ocultar motivos' : 'Ver motivos'}
                            </button>
                          )}
                        </div>

                        {/* Lista expandible de motivos */}
                        {expandedReportes[resena.id] && resena.reportes && (
                          <div className="flex flex-col gap-2 pl-3 sm:pl-4 border-l-2 border-red-500/30">
                            {resena.reportes.map((reporte) => (
                              <div key={reporte.id} className="p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                                  <p className="text-xs sm:text-sm font-medium text-white/80">{reporte.usuario_nombre}</p>
                                  <p className="text-xs text-white/40">
                                    {new Date(reporte.created_at).toLocaleDateString('es-CO')}
                                  </p>
                                </div>
                                <p className="text-xs sm:text-sm text-white/60 leading-relaxed">{reporte.motivo}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Botones de accion */}
                        {confirmAction === `approve-${resena.id}` ? (
                          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                            <p className="text-xs sm:text-sm text-red-400 mb-3">Esto eliminará la reseña y dará un strike al autor. Continuar?</p>
                            <div className="flex flex-col sm:flex-row gap-2">
                              <button
                                onClick={() => handleAprobarReporte(resena.id)}
                                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-red-500/20 text-red-400 text-xs sm:text-sm font-bold hover:bg-red-500/30 transition-colors"
                              >
                                Si, aprobar
                              </button>
                              <button
                                onClick={() => setConfirmAction(null)}
                                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-white/5 text-white/60 text-xs sm:text-sm font-medium hover:bg-white/10 transition-colors"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        ) : confirmAction === `dismiss-${resena.id}` ? (
                          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                            <p className="text-xs sm:text-sm text-white/60 mb-3">La reseña permanecerá publicada y se descartarán los reportes. Continuar?</p>
                            <div className="flex flex-col sm:flex-row gap-2">
                              <button
                                onClick={() => handleDescartarReporte(resena.id)}
                                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-white/10 text-white text-xs sm:text-sm font-bold hover:bg-white/20 transition-colors"
                              >
                                Si, descartar
                              </button>
                              <button
                                onClick={() => setConfirmAction(null)}
                                className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-white/5 text-white/60 text-xs sm:text-sm font-medium hover:bg-white/10 transition-colors"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                            <button
                              onClick={() => setConfirmAction(`approve-${resena.id}`)}
                              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-xs sm:text-sm font-medium hover:bg-red-500/30 transition-colors"
                              data-testid={`aprobar-reporte-${resena.id}`}
                            >
                              <CheckCircle size={16} />
                              Aprobar reporte
                            </button>
                            <button
                              onClick={() => setConfirmAction(`dismiss-${resena.id}`)}
                              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/10 text-white/70 text-xs sm:text-sm font-medium hover:bg-white/20 transition-colors"
                              data-testid={`descartar-reporte-${resena.id}`}
                            >
                              <XCircle size={16} />
                              Descartar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {tab === 'profesores' && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Crear Nuevo Profesor</h2>
            <GlassCard className="p-8" hover={false}>
              <form onSubmit={handleCrearProfesor} className="space-y-6">
                <div>
                  <label className="block text-white/70 mb-2">Nombre completo *</label>
                  <input
                    type="text"
                    value={nuevoProfesor.nombre}
                    onChange={(e) => setNuevoProfesor({ ...nuevoProfesor, nombre: e.target.value })}
                    required
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50"
                    placeholder="Ej: Dr. Juan Pérez"
                    data-testid="input-nombre"
                  />
                </div>

                <div>
                  <label className="block text-white/70 mb-2">Materia principal *</label>
                  <input
                    type="text"
                    value={nuevoProfesor.materia_principal}
                    onChange={(e) =>
                      setNuevoProfesor({ ...nuevoProfesor, materia_principal: e.target.value })
                    }
                    required
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50"
                    placeholder="Ej: Cálculo Diferencial"
                    data-testid="input-materia"
                  />
                </div>

                <div>
                  <label className="block text-white/70 mb-2">Facultad (opcional)</label>
                  <input
                    type="text"
                    value={nuevoProfesor.facultad}
                    onChange={(e) => setNuevoProfesor({ ...nuevoProfesor, facultad: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50"
                    placeholder="Ej: Ingeniería"
                    data-testid="input-facultad"
                  />
                </div>

                <button
                  type="submit"
                  disabled={cargando}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-poli-yellow px-8 py-3 text-base font-bold text-black transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
                  data-testid="submit-btn"
                >
                  {cargando ? (
                    <><Spinner size={20} /> Creando...</>
                  ) : (
                    <>
                      <UserPlus size={20} />
                      Crear Profesor
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Admin;