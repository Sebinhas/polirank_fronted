import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { profesoresAPI, resenasAPI } from '../lib/api';
import GlassCard from '../components/GlassCard';
import StarRating from '../components/StarRating';
import Footer from '../components/Footer';
import { ArrowLeft, Send } from 'lucide-react';
import { toast } from 'sonner';
import Spinner from '../components/Spinner';

const TAGS_DISPONIBLES = [
  { tag: 'Cuchilla', descripcion: 'Califica muy estricto y no perdona ni una décima.' },
  { tag: 'Flexible', descripcion: 'Es muy flexible con las notas y es fácil pasar la materia.' },
  { tag: 'Explica brutal', descripcion: 'Tiene mucha pedagogía y se le entiende todo a la perfección.' },
  { tag: 'Relajado', descripcion: 'No se estresa por la asistencia o por entregas súper rígidas.' },
  { tag: 'Pone a camellar', descripcion: 'Deja muchos trabajos, talleres o proyectos largos durante el semestre.' },
  { tag: 'Exigente', descripcion: 'Pide mucha calidad en los trabajos y nivel en los exámenes.' },
  { tag: 'Duro con las notas', descripcion: 'Aunque explica bien, sacar un 4.0 o más con él es casi un milagro.' },
  { tag: 'Parcero', descripcion: 'Es muy cercano al estudiante, amable y se puede dialogar con él.' },
  { tag: 'Inspirador', descripcion: 'Sus clases te motivan y te hacen amar la carrera.' },
  { tag: 'Pura diapositiva', descripcion: 'Se limita a leer presentaciones y la clase se vuelve monótona.' },
  { tag: 'Puntual', descripcion: 'Llega siempre a tiempo y respeta el horario de salida.' },
  { tag: 'Dinámico', descripcion: 'Sus clases son prácticas, interactivas y nada aburridas.' },
  { tag: 'Impuntual', descripcion: 'Suele llegar tarde a clase o se demora mucho.' },
];

export const CrearResena = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profesor, setProfesor] = useState(null);
  const [calificacion, setCalificacion] = useState(0);
  const [comentario, setComentario] = useState('');
  const [tagsSeleccionados, setTagsSeleccionados] = useState([]);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    cargarProfesor();
  }, [id]);

  const cargarProfesor = async () => {
    try {
      const response = await profesoresAPI.obtener(id);
      setProfesor(response.data);
    } catch (error) {
      toast.error('Error al cargar profesor');
    }
  };

  const toggleTag = (tag) => {
    if (tagsSeleccionados.includes(tag)) {
      setTagsSeleccionados(tagsSeleccionados.filter((t) => t !== tag));
    } else {
      setTagsSeleccionados([...tagsSeleccionados, tag]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (calificacion === 0) {
      toast.error('Por favor selecciona una calificación');
      return;
    }

    setCargando(true);

    try {
      await resenasAPI.crear({
        profesor_id: id,
        calificacion,
        comentario: comentario.trim() || null,
        tags: tagsSeleccionados,
      });

      toast.success('¡Reseña publicada!');
      navigate(`/profesor/${id}`);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Error al publicar reseña');
    } finally {
      setCargando(false);
    }
  };

  if (!profesor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/60">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="background-glow animated-glow">
        <div className="ambient-glow" />
        <div className="accent-glow" />
        <div className="flicker-orb flicker-orb-1" />
      </div>
      <div className="noise-texture" />

      <div className="max-w-2xl mx-auto px-4 py-8 relative z-10">
        <button
          onClick={() => navigate(`/profesor/${id}`)}
          className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
          data-testid="back-btn"
        >
          <ArrowLeft size={20} />
          Volver
        </button>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" data-testid="page-title">
          Reseñar a {profesor.nombre}
        </h1>
        <p className="text-white/60 mb-4">{profesor.materia_principal}</p>

        {/* Disclaimer */}
        <div className="mb-8 p-4 rounded-xl border border-poli-yellow/30 bg-poli-yellow/5">
          <h3 className="text-sm font-bold text-poli-yellow mb-2">📢 Sobre PoliRank</h3>
          <p className="text-xs text-white/70 leading-relaxed">
            PoliRank fue creado para la <strong>transparencia</strong> y la <strong>opinión libre</strong> de cada estudiante. 
            Sin embargo, <strong>no está hecho para insultar, difamar o perseguir</strong> a ningún profesor. 
            Cualquier reseña con vocabulario inapropiado o que atente contra la dignidad de un docente será eliminada 
            y el usuario será revisado. <strong>Reseñas eliminadas = strikes</strong>. Usa esta plataforma con responsabilidad.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <GlassCard className="p-8 mb-6" hover={false}>
            <label className="block text-lg font-medium text-white mb-4">
              Calificación *
            </label>
            <StarRating value={calificacion} onChange={setCalificacion} size={32} />
          </GlassCard>

          <div className="glass-card p-8 mb-6" style={{ overflow: 'visible' }}>
            <label className="block text-lg font-medium text-white mb-2">
              ¿Cómo describirías a este profesor?
            </label>
            <p className="text-sm text-white/60 mb-4">
              Pasa el cursor sobre cada opción para ver su significado
            </p>
            <div className="flex flex-wrap gap-3">
              {TAGS_DISPONIBLES.map((item) => (
                <div key={item.tag} className="relative group">
                  <button
                    type="button"
                    onClick={() => toggleTag(item.tag)}
                    className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                      tagsSeleccionados.includes(item.tag)
                        ? 'border-poli-yellow bg-poli-yellow/20 text-poli-yellow'
                        : 'border-white/20 bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                    data-testid={`tag-${item.tag}`}
                  >
                    {item.tag}
                  </button>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-3 bg-black/95 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none w-72 text-center z-50 shadow-2xl border border-white/10">
                    {item.descripcion}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-black/95" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <GlassCard className="p-8 mb-6" hover={false}>
            <label className="block text-lg font-medium text-white mb-4">
              Tu experiencia (opcional)
            </label>
            <textarea
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Comparte tu experiencia con este profesor..."
              rows={6}
              className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50 resize-none"
              data-testid="comentario-textarea"
            />
          </GlassCard>

          <button
            type="submit"
            disabled={cargando || calificacion === 0}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-poli-yellow px-8 py-4 text-base font-bold text-black transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="submit-btn"
          >
            {cargando ? (
              <><Spinner size={20} /> Publicando...</>
            ) : (
              <>
                <Send size={20} />
                Publicar Reseña
              </>
            )}
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default CrearResena;