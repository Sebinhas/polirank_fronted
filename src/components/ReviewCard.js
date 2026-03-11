import React from 'react';
import GlassCard from './GlassCard';
import StarRating from './StarRating';
import { Flag } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export const ReviewCard = ({ resena, onReportar, mostrarProfesor = false }) => {
  return (
    <GlassCard className="p-6" hover={false} data-testid={`resena-${resena.id}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-white font-medium mb-1">{resena.usuario_nombre || 'Anónimo'}</p>
          <p className="text-xs text-white/40">
            {format(new Date(resena.created_at), "d 'de' MMMM, yyyy", { locale: es })}
          </p>
        </div>
        <StarRating value={resena.calificacion} readonly size={18} />
      </div>
      
      {resena.comentario && (
        <p className="text-white/80 mb-3 leading-relaxed" data-testid="resena-comentario">
          {resena.comentario}
        </p>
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
      
      {onReportar && !resena.reportado && (
        <button
          onClick={() => onReportar(resena.id)}
          className="flex items-center gap-2 text-xs text-white/50 hover:text-red-400 transition-colors"
          data-testid="reportar-resena-btn"
        >
          <Flag size={14} />
          Reportar reseña
        </button>
      )}
      
      {resena.reportado && (
        <div className="flex items-center gap-2 text-xs text-red-400">
          <Flag size={14} />
          Reportado
        </div>
      )}
    </GlassCard>
  );
};

export default ReviewCard;