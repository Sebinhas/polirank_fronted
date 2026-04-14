import React, { useState } from 'react';
import GlassCard from './GlassCard';
import StarRating from './StarRating';
import { Flag, Pencil, Trash2, X, Check } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import ReportReviewModal from './ReportReviewModal';
import Spinner from './Spinner';

export const ReviewCard = ({
  resena,
  onReportar,
  onEditar,
  onEliminar,
  usuarioActualId,
  mostrarProfesor = false,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editando, setEditando] = useState(false);
  const [editCalificacion, setEditCalificacion] = useState(resena.calificacion);
  const [editComentario, setEditComentario] = useState(resena.comentario || '');
  const [confirmEliminar, setConfirmEliminar] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [eliminando, setEliminando] = useState(false);

  const esPropia = usuarioActualId && resena.usuario_id === usuarioActualId;

  const handleConfirmReport = async (resenaId, motivo) => {
    if (onReportar) {
      await onReportar(resenaId, motivo);
    }
  };

  const comentarioOriginal = resena.comentario || '';
  const hayCambios =
    editCalificacion !== resena.calificacion ||
    editComentario.trim() !== comentarioOriginal.trim();

  const handleGuardarEdicion = async () => {
    if (!hayCambios || !onEditar) {
      setEditando(false);
      return;
    }
    setGuardando(true);
    try {
      await onEditar(resena.id, {
        calificacion: editCalificacion,
        comentario: editComentario.trim() || null,
      });
      setEditando(false);
    } finally {
      setGuardando(false);
    }
  };

  const handleCancelarEdicion = () => {
    setEditCalificacion(resena.calificacion);
    setEditComentario(resena.comentario || '');
    setEditando(false);
  };

  const handleEliminar = async () => {
    if (onEliminar) {
      setEliminando(true);
      try {
        await onEliminar(resena.id);
      } finally {
        setEliminando(false);
        setConfirmEliminar(false);
      }
    }
  };

  return (
    <>
      <GlassCard className="p-6" hover={false} data-testid={`resena-${resena.id}`}>
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-white font-medium mb-1">{resena.usuario_nombre || 'Anónimo'}</p>
            <p className="text-xs text-white/40">
              {format(new Date(resena.created_at), "d 'de' MMMM, yyyy", { locale: es })}
            </p>
          </div>
          {editando ? (
            <StarRating value={editCalificacion} onChange={guardando ? undefined : setEditCalificacion} readonly={guardando} size={18} />
          ) : (
            <StarRating value={resena.calificacion} readonly size={18} />
          )}
        </div>

        {editando ? (
          <div className="mb-3">
            <textarea
              value={editComentario}
              onChange={(e) => setEditComentario(e.target.value)}
              disabled={guardando}
              placeholder="Tu experiencia..."
              rows={3}
              maxLength={2000}
              className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
            />
            <div className="flex gap-2 mt-2">
              <button
                onClick={handleGuardarEdicion}
                disabled={guardando || !hayCambios}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-poli-yellow/20 border border-poli-yellow/30 text-poli-yellow text-xs font-medium hover:bg-poli-yellow/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {guardando ? <Spinner size={14} /> : <Check size={14} />}
                {guardando ? 'Guardando...' : 'Guardar'}
              </button>
              <button
                onClick={handleCancelarEdicion}
                disabled={guardando}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs font-medium hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X size={14} />
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <>
            {resena.comentario && (
              <p className="text-white/80 mb-3 leading-relaxed" data-testid="resena-comentario">
                {resena.comentario}
              </p>
            )}
          </>
        )}

        {resena.tags && resena.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {resena.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs rounded-full border border-white/10 bg-white/5 text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          {/* Botones de resena propia */}
          {esPropia && !editando && (
            <>
              <button
                onClick={() => setEditando(true)}
                className="flex items-center gap-1.5 text-xs text-white/50 hover:text-poli-yellow transition-colors"
                data-testid="editar-resena-btn"
              >
                <Pencil size={14} />
                Editar
              </button>
              {confirmEliminar ? (
                <div className="flex items-center gap-2">
                  {eliminando ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-red-400">
                      <Spinner size={12} /> Eliminando...
                    </span>
                  ) : (
                    <>
                      <span className="text-xs text-red-400">Eliminar?</span>
                      <button
                        onClick={handleEliminar}
                        className="text-xs text-red-400 font-medium hover:text-red-300 transition-colors"
                      >
                        Si
                      </button>
                      <button
                        onClick={() => setConfirmEliminar(false)}
                        className="text-xs text-white/50 hover:text-white transition-colors"
                      >
                        No
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setConfirmEliminar(true)}
                  className="flex items-center gap-1.5 text-xs text-white/50 hover:text-red-400 transition-colors"
                  data-testid="eliminar-resena-btn"
                >
                  <Trash2 size={14} />
                  Eliminar
                </button>
              )}
            </>
          )}

          {/* Boton reportar (solo resenas ajenas) */}
          {onReportar && !esPropia && !resena.reportado && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 text-xs text-white/50 hover:text-red-400 transition-colors"
              data-testid="reportar-resena-btn"
            >
              <Flag size={14} />
              Reportar reseña
            </button>
          )}

          {resena.reportado && !esPropia && (
            <div className="flex items-center gap-2 text-xs text-red-400">
              <Flag size={14} />
              Reportado
            </div>
          )}
        </div>
      </GlassCard>

      {onReportar && !esPropia && (
        <ReportReviewModal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          onConfirm={handleConfirmReport}
          resenaId={resena.id}
        />
      )}
    </>
  );
};

export default ReviewCard;
