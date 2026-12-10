import { defineConfig } from 'vite';

const phpPreviewGuard = {
  name: 'php-api-preview-guard',
  configureServer(server) {
    server.middlewares.use('/api', (request, response, next) => {
      const pathname = (request.url || '').split('?')[0];
      if (!pathname.endsWith('.php')) return next();

      response.statusCode = 503;
      response.setHeader('Content-Type', 'application/json; charset=utf-8');
      response.end(JSON.stringify({
        ok: false,
        message: 'APIهای PHP در پیش‌نمایش npm اجرا نمی‌شوند؛ برای ثبت آنلاین، وب‌سرور PHP و پایگاه داده را راه‌اندازی کنید.'
      }));
    });
  },
};

export default defineConfig({
  root: 'public',
  plugins: [phpPreviewGuard],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: true,
    allowedHosts: true,
  },
});
