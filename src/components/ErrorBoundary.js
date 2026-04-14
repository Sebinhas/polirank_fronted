import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/home';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="background-glow">
            <div className="ambient-glow" />
            <div className="accent-glow" />
          </div>
          <div className="noise-texture" />

          <div className="relative z-10 max-w-md w-full text-center">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
              <AlertTriangle className="mx-auto mb-4 text-poli-yellow" size={48} />
              <h2 className="text-2xl font-bold text-white mb-2">Algo salió mal</h2>
              <p className="text-white/60 mb-6">
                Ocurrió un error inesperado. Intenta recargar la página.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={this.handleReload}
                  className="inline-flex items-center gap-2 rounded-full bg-poli-yellow px-6 py-2 text-sm font-bold text-black transition-transform hover:scale-105 active:scale-95"
                >
                  <RefreshCw size={16} />
                  Recargar
                </button>
                <button
                  onClick={this.handleGoHome}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  <Home size={16} />
                  Inicio
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
