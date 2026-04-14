import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { profesoresAPI, resenasAPI } from '../lib/api';
import GlassCard from '../components/GlassCard';
import StarRating from '../components/StarRating';
import ReviewCard from '../components/ReviewCard';
import Footer from '../components/Footer';
import { ArrowLeft, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Skeleton } from '../components/ui/skeleton';

export const ProfesorDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profesor, setProfesor] = useState(null);
  const [resenas, setResenas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [tagStats, setTagStats] = useState({});
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

  useEffect(() => {
    cargarDatos();
  }, [id]);

  const cargarDatos = async () => {
    try {
      const [profesorRes, resenasRes] = await Promise.all([
        profesoresAPI.obtener(id),
        resenasAPI.listarPorProfesor(id),
      ]);

      setProfesor(profesorRes.data);
      setResenas(resenasRes.data);

      const tags = {};
      resenasRes.data.forEach((resena) => {
        if (resena.tags) {
          resena.tags.forEach((tag) => {
            tags[tag] = (tags[tag] || 0) + 1;
          });
        }
      });
      setTagStats(tags);
    } catch (error) {
      toast.error('Error al cargar datos del profesor');
    } finally {
      setCargando(false);
    }
  };

  const handleReportar = async (resenaId, motivo) => {
    try {
      await resenasAPI.reportar(resenaId, motivo);
      toast.success('Reseña reportada');
      cargarDatos();
    } catch (error) {
      const msg = error.response?.data?.detail || 'Error al reportar reseña';
      toast.error(msg);
    }
  };

  const handleEditar = async (resenaId, data) => {
    try {
      await resenasAPI.editar(resenaId, data);
      toast.success('Reseña actualizada');
      cargarDatos();
    } catch (error) {
      const msg = error.response?.data?.detail || 'Error al editar reseña';
      toast.error(msg);
    }
  };

  const handleEliminar = async (resenaId) => {
    try {
      await resenasAPI.eliminar(resenaId);
      toast.success('Reseña eliminada');
      cargarDatos();
    } catch (error) {
      const msg = error.response?.data?.detail || 'Error al eliminar reseña';
      toast.error(msg);
    }
  };

  if (cargando) {
    return (
      <div className="min-h-screen pb-24 relative">
        <div className="background-glow">
          <div className="ambient-glow" />
          <div className="accent-glow" />
        </div>
        <div className="noise-texture" />
        <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
          <Skeleton className="h-5 w-20 mb-6" />
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
              <Skeleton className="w-24 h-24 rounded-full" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <Skeleton className="h-12 w-16" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-8 w-24 rounded-full" />
              ))}
            </div>
          </div>
          <Skeleton className="h-6 w-32 mb-6" />
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                  <Skeleton className="h-4 w-20" />
                </div>
                <Skeleton className="h-3 w-full mb-2" />
                <Skeleton className="h-3 w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!profesor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/60">Profesor no encontrado</div>
      </div>
    );
  }

  const topTags = Object.entries(tagStats)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6);

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="background-glow animated-glow">
        <div className="ambient-glow" />
        <div className="accent-glow" />
        <div className="flicker-orb flicker-orb-1" />
      </div>
      <div className="noise-texture" />

      <div className="max-w-4xl mx-auto px-4 py-8 relative z-10">
        <button
          onClick={() => navigate('/home')}
          className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
          data-testid="back-btn"
        >
          <ArrowLeft size={20} />
          Volver
        </button>

        <GlassCard className="p-8 mb-8" hover={false}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
            <img
              src={profesor.foto_url}
              alt={profesor.nombre}
              className="w-24 h-24 rounded-full border-4 border-white/20"
            />
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" data-testid="profesor-nombre">
                {profesor.nombre}
              </h1>
              <p className="text-lg text-white/70 mb-1">{profesor.materia_principal}</p>
              {profesor.facultad && (
                <p className="text-sm text-white/50">{profesor.facultad}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl font-bold text-poli-yellow" data-testid="calificacion-promedio">
              {profesor.promedio_calificacion.toFixed(1)}
            </div>
            <div>
              <StarRating value={Math.round(profesor.promedio_calificacion)} readonly size={28} />
              <p className="text-sm text-white/50 mt-1">
                {profesor.total_resenas} reseña{profesor.total_resenas !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          {topTags.length > 0 && (
            <div>
              <p className="text-sm text-white/50 mb-3 uppercase tracking-wider">Tags más populares</p>
              <div className="flex flex-wrap gap-2">
                {topTags.map(([tag, count]) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full border border-poli-yellow/30 bg-poli-yellow/10 text-white font-medium text-sm"
                  >
                    {tag} ({count})
                  </span>
                ))}
              </div>
            </div>
          )}
        </GlassCard>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            Reseñas <span className="text-white/60 font-normal text-lg">({resenas.length})</span>
          </h2>
          <button
            onClick={() => navigate(`/profesor/${id}/resenar`)}
            className="inline-flex items-center gap-2 rounded-full bg-poli-yellow px-6 py-2 text-sm font-bold text-black transition-transform hover:scale-105 active:scale-95"
            data-testid="add-review-btn"
          >
            <Plus size={18} />
            Añadir Reseña
          </button>
        </div>

        {resenas.length === 0 ? (
          <GlassCard className="p-8 text-center" hover={false}>
            <p className="text-white/60">Aún no hay reseñas para este profesor</p>
          </GlassCard>
        ) : (
          <div className="space-y-4">
            {resenas.map((resena) => (
              <div key={resena.id} className="py-2">
                <ReviewCard
                  resena={resena}
                  onReportar={handleReportar}
                  onEditar={handleEditar}
                  onEliminar={handleEliminar}
                  usuarioActualId={usuario.id}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProfesorDetalle;