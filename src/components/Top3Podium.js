import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import GlassCard from './GlassCard';

const MEDAL_COLORS = {
  1: {
    bg: 'from-yellow-500 to-yellow-600',
    border: 'border-yellow-500/50',
    text: 'text-yellow-500',
    icon: Trophy,
    label: '🥇 Mejor Profesor',
    size: 'scale-110'
  },
  2: {
    bg: 'from-gray-300 to-gray-400',
    border: 'border-gray-400/50',
    text: 'text-gray-300',
    icon: Medal,
    label: '🥈 Segundo Lugar',
    size: 'scale-100'
  },
  3: {
    bg: 'from-orange-600 to-orange-700',
    border: 'border-orange-600/50',
    text: 'text-orange-500',
    icon: Award,
    label: '🥉 Tercer Lugar',
    size: 'scale-95'
  }
};

export const Top3Podium = ({ profesores }) => {
  if (!profesores || profesores.length === 0) return null;

  // Ordenar profesores por posición y luego reorganizar para mostrar: 2do, 1ro, 3ro (podio visual)
  const profesoresOrdenados = [...profesores].sort((a, b) => (a.posicion || 0) - (b.posicion || 0));
  const ordenPodio = [
    profesoresOrdenados.find(p => p.posicion === 2), // Segundo (izquierda)
    profesoresOrdenados.find(p => p.posicion === 1), // Primero (centro)
    profesoresOrdenados.find(p => p.posicion === 3)  // Tercero (derecha)
  ].filter(Boolean);

  return (
    <div className="mb-12" data-testid="top3-podium">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
          🏆 Top 3 Profesores
        </h2>
        <p className="text-white/60">Los mejores evaluados de El Poli</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto pt-12 px-4">
        {ordenPodio.map((profesor, idx) => {
          // Usar la posición que viene del backend
          const posicionReal = profesor.posicion || (idx === 1 ? 1 : idx === 0 ? 2 : 3);
          const config = MEDAL_COLORS[posicionReal];
          const Icon = config.icon;

          return (
            <Link
              key={profesor.id}
              to={`/profesor/${profesor.id}`}
              className={`transform transition-all duration-300 hover:-translate-y-2 ${
                posicionReal === 1 ? 'md:order-2' : posicionReal === 2 ? 'md:order-1' : 'md:order-3'
              }`}
              data-testid={`podium-position-${posicionReal}`}
            >
              <div className={`glass-card p-6 relative ${config.border} border-2 ${config.size}`} style={{ overflow: 'visible' }}>
                {/* Medalla en la esquina */}
                <div className={`absolute -top-6 -right-3 w-16 h-16 rounded-full bg-gradient-to-br ${config.bg} flex items-center justify-center shadow-2xl z-20 border-4 border-poli-dark`}>
                  <Icon className="text-white" size={28} />
                </div>

                {/* Foto del profesor */}
                <div className="flex justify-center mb-4">
                  <div className={`relative w-24 h-24 rounded-full border-4 ${config.border} overflow-hidden`}>
                    <img
                      src={profesor.foto_url}
                      alt={profesor.nombre}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Info del profesor */}
                <div className="text-center">
                  <p className={`text-xs font-bold ${config.text} mb-2 uppercase tracking-wider`}>
                    {config.label}
                  </p>
                  <h3 className="text-xl font-bold text-white mb-1" data-testid={`profesor-nombre-${posicionReal}`}>
                    {profesor.nombre}
                  </h3>
                  <p className="text-sm text-white/60 mb-3">{profesor.materia_principal}</p>

                  {/* Calificación */}
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          className={
                            star <= Math.round(profesor.promedio_calificacion)
                              ? 'fill-poli-yellow text-poli-yellow'
                              : 'fill-none text-white/30'
                          }
                        />
                      ))}
                    </div>
                    <span className="text-lg font-bold text-poli-yellow">
                      {profesor.promedio_calificacion.toFixed(1)}
                    </span>
                  </div>
                  
                  <p className="text-xs text-white/50">
                    {profesor.total_resenas} reseña{profesor.total_resenas !== 1 ? 's' : ''}
                  </p>
                </div>

                {/* Efecto de brillo */}
                <div className={`absolute inset-0 bg-gradient-to-t ${config.bg} opacity-0 hover:opacity-5 transition-opacity rounded-2xl pointer-events-none`} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Top3Podium;
