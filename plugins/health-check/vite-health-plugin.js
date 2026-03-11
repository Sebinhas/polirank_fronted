// vite-health-plugin.js
// Vite plugin that tracks build state and health metrics

class ViteHealthPlugin {
  constructor() {
    this.status = {
      state: 'idle',           // idle, compiling, success, failed
      errors: [],
      warnings: [],
      lastCompileTime: null,
      lastSuccessTime: null,
      compileDuration: 0,
      totalCompiles: 0,
      firstCompileTime: null,
    };
    this.instance = this;
  }

  getStatus() {
    return {
      ...this.status,
      // Add computed fields
      isHealthy: this.status.state === 'success',
      errorCount: this.status.errors.length,
      warningCount: this.status.warnings.length,
      hasCompiled: this.status.totalCompiles > 0,
    };
  }

  // Get simplified status for quick checks
  getSimpleStatus() {
    return {
      state: this.status.state,
      isHealthy: this.status.state === 'success',
      errorCount: this.status.errors.length,
      warningCount: this.status.warnings.length,
    };
  }

  // Reset statistics (useful for testing)
  reset() {
    this.status = {
      state: 'idle',
      errors: [],
      warnings: [],
      lastCompileTime: null,
      lastSuccessTime: null,
      compileDuration: 0,
      totalCompiles: 0,
      firstCompileTime: null,
    };
  }
}

function viteHealthPlugin() {
  const plugin = new ViteHealthPlugin();

  return {
    name: 'vite-health-plugin',
    instance: plugin,
    configureServer(server) {
      // Track build start
      server.ws.on('connection', () => {
        if (plugin.status.state === 'idle') {
          const now = Date.now();
          plugin.status.state = 'compiling';
          plugin.status.lastCompileTime = now;
          if (!plugin.status.firstCompileTime) {
            plugin.status.firstCompileTime = now;
          }
        }
      });

      // Track successful builds
      server.middlewares.use((req, res, next) => {
        if (req.url === '/' || req.url.startsWith('/src/')) {
          if (plugin.status.state === 'compiling') {
            plugin.status.totalCompiles++;
            plugin.status.state = 'success';
            plugin.status.lastSuccessTime = Date.now();
            if (plugin.status.lastCompileTime) {
              plugin.status.compileDuration = Date.now() - plugin.status.lastCompileTime;
            }
            plugin.status.errors = [];
            plugin.status.warnings = [];
          }
        }
        next();
      });
    },
    handleHotUpdate({ file, server }) {
      const now = Date.now();
      plugin.status.state = 'compiling';
      plugin.status.lastCompileTime = now;
      if (!plugin.status.firstCompileTime) {
        plugin.status.firstCompileTime = now;
      }
    },
    buildStart() {
      const now = Date.now();
      plugin.status.state = 'compiling';
      plugin.status.lastCompileTime = now;
      if (!plugin.status.firstCompileTime) {
        plugin.status.firstCompileTime = now;
      }
    },
    buildEnd(error) {
      plugin.status.totalCompiles++;
      if (error) {
        plugin.status.state = 'failed';
        plugin.status.errors = [{
          message: error.message,
          stack: error.stack,
        }];
      } else {
        plugin.status.state = 'success';
        plugin.status.lastSuccessTime = Date.now();
        plugin.status.errors = [];
        plugin.status.warnings = [];
      }
      if (plugin.status.lastCompileTime) {
        plugin.status.compileDuration = Date.now() - plugin.status.lastCompileTime;
      }
    },
  };
}

module.exports = viteHealthPlugin;

