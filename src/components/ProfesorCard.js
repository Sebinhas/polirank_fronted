import React from 'react';
import { Link } from 'react-router-dom';
import GlassCard from './GlassCard';
import StarRating from './StarRating';

export const ProfesorCard = ({ profesor }) => {
  return (
    <Link to={`/profesor/${profesor.id}`} data-testid={`profesor-card-${profesor.id}`}>
      <GlassCard className="p-6 cursor-pointer">
        <div className="flex items-start gap-4">
          <img
            src={profesor.foto_url}
            alt={profesor.nombre}
            className="w-16 h-16 rounded-full border-2 border-white/20"
          />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-1" data-testid="profesor-nombre">
              {profesor.nombre}
            </h3>
            <p className="text-sm text-white/60 mb-3">{profesor.materia_principal}</p>
            <div className="flex items-center gap-3">
              <StarRating value={Math.round(profesor.promedio_calificacion)} readonly size={20} />
              <span className="text-lg font-bold text-poli-yellow" data-testid="profesor-calificacion">
                {profesor.promedio_calificacion.toFixed(1)}
              </span>
              <span className="text-sm text-white/50">({profesor.total_resenas} reseñas)</span>
            </div>
          </div>
        </div>
      </GlassCard>
    </Link>
  );
};

export default ProfesorCard;