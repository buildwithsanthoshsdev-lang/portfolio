import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import {
  handleSendOtpRequest,
  handleVerifyOtpRequest,
  handleHealthRequest
} from './server/otpController.js'

function createOtpMiddleware() {
  return async (req, res, next) => {
    const url = req.url ? req.url.split('?')[0] : '';

    // Helper to adapt Connect/Node res to Express-like res.status().json()
    const setupRes = (resObj) => {
      resObj.status = (code) => {
        resObj.statusCode = code;
        return resObj;
      };
      resObj.json = (data) => {
        resObj.setHeader('Content-Type', 'application/json');
        resObj.end(JSON.stringify(data));
      };
    };

    if (url === '/api/send-otp' && req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => { body += chunk; });
      req.on('end', async () => {
        try {
          req.body = body ? JSON.parse(body) : {};
        } catch {
          req.body = {};
        }
        setupRes(res);
        await handleSendOtpRequest(req, res);
      });
      return;
    }

    if (url === '/api/verify-otp' && req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => { body += chunk; });
      req.on('end', async () => {
        try {
          req.body = body ? JSON.parse(body) : {};
        } catch {
          req.body = {};
        }
        setupRes(res);
        await handleVerifyOtpRequest(req, res);
      });
      return;
    }

    if (url === '/api/otp-health' && req.method === 'GET') {
      setupRes(res);
      return handleHealthRequest(req, res);
    }

    next();
  };
}

function otpApiPlugin() {
  return {
    name: 'otp-api-plugin',
    configureServer(server) {
      server.middlewares.use(createOtpMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createOtpMiddleware());
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), otpApiPlugin()],
  server: {
    host: true,
    port: 5173,
    hmr: {
      overlay: false
    }
  },
  build: {
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-icons')) {
              return 'vendor-icons';
            }
            if (id.includes('@supabase')) {
              return 'vendor-supabase';
            }
            if (id.includes('react-syntax-highlighter') || id.includes('react-markdown')) {
              return 'vendor-highlighter';
            }
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'vendor-react';
            }
          }
        }
      }
    }
  }
})
