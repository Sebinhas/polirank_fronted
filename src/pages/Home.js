import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { profesoresAPI } from '../lib/api';
import ProfesorCard from '../components/ProfesorCard';
import SearchBar from '../components/SearchBar';
import Top3Podium from '../components/Top3Podium';
import Footer from '../components/Footer';
import { Home as HomeIcon, User, Shield, LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { Skeleton } from '../components/ui/skeleton';

export const Home = () => {
  const [profesores, setProfesores] = useState([]);
  const [top3, setTop3] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioData = localStorage.getItem('usuario');
    if (usuarioData) {
      setUsuario(JSON.parse(usuarioData));
    }
    cargarDatos();
  }, []);

  const cargarDatos = async (searchTerm = '') => {
    try {
      const [profesoresRes, top3Res] = await Promise.all([
        profesoresAPI.listar(searchTerm),
        profesoresAPI.obtenerTop(),
      ]);
      setProfesores(profesoresRes.data);
      setTop3(top3Res.data);
    } catch (error) {
      toast.error('Error al cargar datos');
    } finally {
      setCargando(false);
    }
  };

  const handleBusqueda = (valor) => {
    setBusqueda(valor);
    cargarDatos(valor);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    navigate('/');
    toast.success('Sesión cerrada');
  };

  return (
    <div className="min-h-screen pb-24 relative">
      <div className="background-glow animated-glow">
        <div className="ambient-glow" />
        <div className="accent-glow" />
        <div className="flicker-orb flicker-orb-1" />
      </div>
      <div className="noise-texture" />

      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2" data-testid="home-title">
              Top Profesores del Poli
            </h1>
            <p className="text-white/60">Encuentra y califica a tus profesores</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
            data-testid="logout-btn"
          >
            <LogOut size={16} />
            Cerrar Sesión
          </button>
        </div>

        <SearchBar
          value={busqueda}
          onChange={handleBusqueda}
          placeholder="Busca a tu profe, materia o facultad..."
          className="mb-8"
        />

        {/* Top 3 Podium */}
        {!busqueda && top3.length > 0 && <Top3Podium profesores={top3} />}

        <h2 className="text-2xl font-bold text-white mb-6">
          {busqueda ? 'Resultados de búsqueda' : 'Todos los Profesores'}
        </h2>

        {cargando ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Skeleton className="w-14 h-14 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            ))}
          </div>
        ) : profesores.length === 0 ? (
          <div className="text-center text-white/60 py-12" data-testid="no-results">
            No se encontraron profesores
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profesores.map((profesor) => (
              <ProfesorCard key={profesor.id} profesor={profesor} />
            ))}
          </div>
        )}
      </div>

      <nav className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-white/10 bg-poli-green/80 backdrop-blur-2xl shadow-2xl flex justify-around p-3 max-w-md mx-auto" data-testid="bottom-nav">
        <button
          onClick={() => navigate('/home')}
          className="flex flex-col items-center gap-1 text-poli-yellow"
          data-testid="nav-home"
        >
          <HomeIcon size={24} />
          <span className="text-xs">Inicio</span>
        </button>
        <button
          onClick={() => navigate('/perfil')}
          className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors"
          data-testid="nav-perfil"
        >
          <User size={24} />
          <span className="text-xs">Perfil</span>
        </button>
        {usuario?.rol === 'admin' && (
          <button
            onClick={() => navigate('/admin')}
            className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition-colors"
            data-testid="nav-admin"
          >
            <Shield size={24} />
            <span className="text-xs">Admin</span>
          </button>
        )}
      </nav>

      <Footer />
    </div>
  );
};

export default Home;