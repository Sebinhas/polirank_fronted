import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import Footer from '../components/Footer';
import { authAPI } from '../lib/api';
import { generarAvatarConIniciales } from '../lib/utils';
import { LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import Spinner from '../components/Spinner';

export const Landing = () => {
  const [modo, setModo] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const cambiarModo = (nuevoModo) => {
    setModo(nuevoModo);
    setEmail('');
    setPassword('');
    setNombre('');
    setMostrarPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    // Validar correo institucional (permitir @poli.com para admins)
    if (!(email.endsWith('@elpoli.edu.co') || email.endsWith('@poli.com'))) {
      toast.error('Debes usar tu correo institucional @elpoli.edu.co');
      setCargando(false);
      return;
    }

    try {
      let response;
      if (modo === 'login') {
        response = await authAPI.login({ email, password });
        toast.success('¡Bienvenido de vuelta!');
      } else {
        // Generar avatar con iniciales del nombre
        const foto_url = generarAvatarConIniciales(nombre);
        response = await authAPI.registro({ email, password, nombre, foto_url });
        toast.success('¡Cuenta creada exitosamente!');
      }

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('usuario', JSON.stringify(response.data.usuario));
      navigate('/home');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Error al autenticar');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="background-glow animated-glow">
        <div className="ambient-glow" />
        <div className="accent-glow" />
        <div className="flicker-orb flicker-orb-1" />
        <div className="flicker-orb flicker-orb-2" />
        <div className="flicker-orb flicker-orb-3" />
      </div>
      <div className="noise-texture" />

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" data-testid="landing-title">
            PoliRank
          </h1>
          <p className="text-lg text-white/70">Califica a tus profes del Poli</p>
        </div>

        <GlassCard className="p-8" hover={false}>
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => cambiarModo('login')}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                modo === 'login'
                  ? 'bg-poli-yellow text-black'
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}
              data-testid="tab-login"
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => cambiarModo('registro')}
              className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                modo === 'registro'
                  ? 'bg-poli-yellow text-black'
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}
              data-testid="tab-registro"
            >
              Registrarse
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {modo === 'registro' && (
              <div>
                <label className="block text-sm text-white/70 mb-2">Nombre</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50"
                  placeholder="Tu nombre completo"
                  data-testid="input-nombre"
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-white/70 mb-2">Correo electrónico institucional</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50"
                placeholder="tu.nombre@elpoli.edu.co"
                data-testid="input-email"
              />
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-2">Contraseña</label>
              <div className="relative">
                <input
                  type={mostrarPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 pr-12 text-white placeholder-white/30 backdrop-blur-md focus:border-poli-yellow/50 focus:outline-none focus:ring-1 focus:ring-poli-yellow/50"
                  placeholder="••••••••"
                  data-testid="input-password"
                />
                <button
                  type="button"
                  onClick={() => setMostrarPassword(!mostrarPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition-colors"
                  data-testid="toggle-password"
                >
                  {mostrarPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-poli-yellow px-8 py-3 text-sm font-bold text-black transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
              data-testid="submit-btn"
            >
              {cargando ? (
                <><Spinner size={18} /> Cargando...</>
              ) : modo === 'login' ? (
                <>
                  <LogIn size={18} />
                  Iniciar Sesión
                </>
              ) : (
                <>
                  <UserPlus size={18} />
                  Crear Cuenta
                </>
              )}
            </button>
          </form>
        </GlassCard>
      </div>

      <Footer />
    </div>
  );
};

export default Landing;