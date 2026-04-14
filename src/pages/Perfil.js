import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../lib/api';
import GlassCard from '../components/GlassCard';
import Footer from '../components/Footer';
import { ArrowLeft, Camera, Save, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';
import Spinner from '../components/Spinner';

const AVATARES_DISPONIBLES = [
  'https://ui-avatars.com/api/?name=Estudiante&size=200&background=0c8d32&color=fff&bold=true',
  'https://ui-avatars.com/api/?name=Usuario&size=200&background=026e31&color=fff&bold=true',
  'https://ui-avatars.com/api/?name=Alumno&size=200&background=196844&color=fff&bold=true',
  'https://ui-avatars.com/api/?name=Persona&size=200&background=013a06&color=fff&bold=true',
  'https://ui-avatars.com/api/?name=User&size=200&background=0a7029&color=fff&bold=true',
  'https://ui-avatars.com/api/?name=Member&size=200&background=0d6e2f&color=fff&bold=true',
];

export const Perfil = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState('');
  const [semestre, setSemestre] = useState('');
  const [carrera, setCarrera] = useState('');
  const [fotoUrl, setFotoUrl] = useState('');
  const [mostrarAvatares, setMostrarAvatares] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    cargarPerfil();
  }, []);

  const cargarPerfil = async () => {
    try {
      const response = await authAPI.obtenerUsuario();
      const userData = response.data;
      setUsuario(userData);
      setNombre(userData.nombre || '');
      setSemestre(userData.semestre || '');
      setCarrera(userData.carrera || '');
      setFotoUrl(userData.foto_url || AVATARES_DISPONIBLES[0]);
    } catch (error) {
      toast.error('Error al cargar perfil');
    }
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setCargando(true);

    try {
      const response = await authAPI.actualizarPerfil({
        nombre,
        semestre: semestre ? parseInt(semestre) : null,
        carrera: carrera || null,
        foto_url: fotoUrl,
      });

      setUsuario(response.data);
      localStorage.setItem('usuario', JSON.stringify(response.data));
      toast.success('¡Perfil actualizado!');
      setEditando(false);
    } catch (error) {
      toast.error('Error al actualizar perfil');
    } finally {
      setCargando(false);
    }
  };

  const seleccionarAvatar = (avatarUrl) => {
    setFotoUrl(avatarUrl);
    setMostrarAvatares(false);
  };

  if (!usuario) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/60">Cargando perfil...</div>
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

      <div className="max-w-3xl mx-auto px-4 py-8 relative z-10">
        <button
          onClick={() => navigate('/home')}
          className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
          data-testid="back-btn"
        >
          <ArrowLeft size={20} />
          Volver
        </button>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8" data-testid="profile-title">
          Mi Perfil
        </h1>

        <GlassCard className="p-8" hover={false}>
          {/* Foto de perfil */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-4 border-poli-yellow/30 overflow-hidden">
                <img
                  src={fotoUrl || AVATARES_DISPONIBLES[0]}
                  alt="Foto de perfil"
                  className="w-full h-full object-cover"
                />
              </div>
              {editando && (
                <button
                  onClick={() => setMostrarAvatares(!mostrarAvatares)}
                  className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-poli-yellow text-black flex items-center justify-center hover:scale-110 transition-transform"
                  data-testid="change-avatar-btn"
                >
                  <Camera size={20} />
                </button>
              )}
            </div>
          </div>

          {/* Selector de avatares */}
          {mostrarAvatares && (
            <div className="mb-6 p-4 rounded-xl border border-white/10 bg-black/20">
              <p className="text-sm text-white/70 mb-3">Selecciona tu avatar:</p>
              <div className="grid grid-cols-6 gap-3">
                {AVATARES_DISPONIBLES.map((avatar, idx) => (
                  <button
                    key={idx}
                    onClick={() => seleccionarAvatar(avatar)}
                    className={`w-16 h-16 rounded-full border-2 overflow-hidden hover:scale-110 transition-transform ${
                      fotoUrl === avatar ? 'border-poli-yellow' : 'border-white/20'
                    }`}
                  >
                    <img src={avatar} alt={`Avatar ${idx + 1}`} className="w-full h-full" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleGuardar} className="space-y-6">
            {/* Email (no editable) */}
            <div>
              <label className="block text-sm text-white/70 mb-2">Correo institucional</label>
              <input
                type="email"
                value={usuario.email}
                disabled
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white/50 cursor-not-allowed"
              />
            </div>

            {/* Nombre */}
            <div>
              <label className="block text-sm text-white/70 mb-2">Nombre completo</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                disabled={!editando}
                required
                className={`w-full rounded-xl border border-white/10 px-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50 ${
                  !editando ? 'bg-black/20 cursor-not-allowed' : 'bg-black/20'
                }`}
                data-testid="input-nombre"
              />
            </div>

            {/* Carrera */}
            <div>
              <label className="block text-sm text-white/70 mb-2">Carrera</label>
              <input
                type="text"
                value={carrera}
                onChange={(e) => setCarrera(e.target.value)}
                disabled={!editando}
                placeholder="Ej: Ingeniería de Sistemas"
                className={`w-full rounded-xl border border-white/10 px-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50 ${
                  !editando ? 'bg-black/20 cursor-not-allowed' : 'bg-black/20'
                }`}
                data-testid="input-carrera"
              />
            </div>

            {/* Semestre */}
            <div>
              <label className="block text-sm text-white/70 mb-2">Semestre</label>
              <select
                value={semestre}
                onChange={(e) => setSemestre(e.target.value)}
                disabled={!editando}
                className={`w-full rounded-xl border border-white/10 px-4 py-3 text-white backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50 ${
                  !editando ? 'bg-black/20 cursor-not-allowed' : 'bg-black/20'
                }`}
                data-testid="input-semestre"
              >
                <option value="">Selecciona tu semestre</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}° Semestre
                  </option>
                ))}
              </select>
            </div>

            {/* Botones */}
            <div className="flex gap-4">
              {!editando ? (
                <button
                  type="button"
                  onClick={() => setEditando(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-poli-yellow px-8 py-3 text-base font-bold text-black transition-transform hover:scale-105 active:scale-95"
                  data-testid="edit-btn"
                >
                  <UserIcon size={20} />
                  Editar Perfil
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setEditando(false);
                      cargarPerfil();
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent px-8 py-3 text-base font-medium text-white transition-colors hover:bg-white/10"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={cargando}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-poli-yellow px-8 py-3 text-base font-bold text-black transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
                    data-testid="save-btn"
                  >
                    {cargando ? <Spinner size={20} /> : <Save size={20} />}
                    {cargando ? 'Guardando...' : 'Guardar'}
                  </button>
                </>
              )}
            </div>
          </form>
        </GlassCard>
      </div>

      <Footer />
    </div>
  );
};

export default Perfil;
