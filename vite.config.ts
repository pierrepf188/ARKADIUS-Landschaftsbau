import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      {
        name: 'save-logo-plugin',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/api/save-logo' && req.method === 'POST') {
              let body = '';
              req.on('data', chunk => {
                body += chunk.toString();
              });
              req.on('end', () => {
                try {
                  const { logo } = JSON.parse(body);
                  if (logo && logo.startsWith('data:image/')) {
                    const filePath = path.resolve(__dirname, 'src/logo_data.ts');
                    
                    // Overwrite logo_data.ts with the received base64 string
                    const fileContent = `export const customLogoBase64 = ${JSON.stringify(logo)};\n`;
                    fs.writeFileSync(filePath, fileContent);
                    console.log('Logo successfully saved permanently to /src/logo_data.ts!');
                    
                    res.statusCode = 200;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ success: true }));
                    return;
                  }
                } catch (e) {
                  console.error('Error saving logo:', e);
                }
                res.statusCode = 400;
                res.end('Invalid request');
              });
            } else {
              next();
            }
          });
        }
      }
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
