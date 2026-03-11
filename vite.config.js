// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);

// Check if we're in development mode
const isDevServer = process.env.NODE_ENV !== 'production';

// Environment variable overrides
const config = {
  enableHealthCheck: process.env.ENABLE_HEALTH_CHECK === 'true',
  enableVisualEdits: isDevServer, // Only enable during dev server
};

// Conditionally load visual edits modules only in dev mode
let setupDevServer;
let babelMetadataPlugin;

if (config.enableVisualEdits) {
  setupDevServer = require('./plugins/visual-edits/dev-server-setup');
  babelMetadataPlugin = require('./plugins/visual-edits/babel-metadata-plugin');
}

// Conditionally load health check modules only if enabled
let setupHealthEndpoints;
let ViteHealthPlugin;

if (config.enableHealthCheck) {
  setupHealthEndpoints = require('./plugins/health-check/health-endpoints');
  ViteHealthPlugin = require('./plugins/health-check/vite-health-plugin');
}

export default defineConfig({
  plugins: [
    react({
      include: /\.(jsx|js)$/,
      jsxRuntime: 'automatic',
      jsxImportSource: 'react',
      // Use Babel to handle .js files with JSX
      babel: {
        presets: [
          ['@babel/preset-react', { runtime: 'automatic' }],
        ],
        plugins: [
          ...(config.enableVisualEdits && babelMetadataPlugin ? [babelMetadataPlugin] : []),
        ],
      },
    }),
    // Health check plugin for Vite
    config.enableHealthCheck && ViteHealthPlugin
      ? ViteHealthPlugin()
      : null,
  ].filter(Boolean),
  
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },


  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
      jsx: 'automatic',
    },
  },

  server: {
    port: 3000,
    open: false,
    // Setup custom middleware for visual edits and health checks
    configureServer(server) {
      // Apply visual edits dev server setup
      if (config.enableVisualEdits && setupDevServer) {
        const expressApp = express();
        setupDevServer({ app: expressApp, server });
        server.middlewares.use((req, res, next) => {
          expressApp(req, res, next);
        });
      }

      // Setup health check endpoints
      if (config.enableHealthCheck && setupHealthEndpoints) {
        const healthPlugin = server.config.plugins.find(
          (p) => p && p.name === 'vite-health-plugin'
        );
        if (healthPlugin && healthPlugin.instance) {
          const expressApp = express();
          setupHealthEndpoints(expressApp, healthPlugin.instance);
          server.middlewares.use((req, res, next) => {
            expressApp(req, res, next);
          });
        }
      }
    },
  },

  build: {
    outDir: 'build',
    sourcemap: true,
  },
});

