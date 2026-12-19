import express, { Express, Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import contactRoutes from './routes/contact.route';
import authRoutes from './routes/auth.route';
import teacherRoutes from './routes/teacher.route';
import studentRoutes from './routes/student.route';
import chatRoutes from './routes/chat.route';
import adminRoutes from './routes/admin.route';
import courseRoutes from './routes/course.route';
import campusRoutes from './routes/campus.route';
import newsRoutes from './routes/news.route';
import studentCenterRoutes from './routes/studentCenter.route';
import radioRoutes from './routes/radio.route';
import eventRoutes from './routes/event.route';
import settingRoutes from './routes/setting.route';
import { getRouteSeo, injectRouteSeoHtml } from './seo';

const app: Express = express();

// Seguridad básica y soporte detrás de proxy (Cloudflare)
app.disable('x-powered-by');
app.set('trust proxy', 1);

// Redirección 301 canónica de www.tecnica7ldz.edu.ar -> tecnica7ldz.edu.ar (solo GET/HEAD)
app.use((req: Request, res: Response, next: NextFunction) => {
  if (
    (req.method === 'GET' || req.method === 'HEAD') &&
    req.hostname === 'www.tecnica7ldz.edu.ar'
  ) {
    return res.redirect(301, `https://tecnica7ldz.edu.ar${req.originalUrl}`);
  }
  next();
});

// Cabeceras de seguridad y buenas prácticas web/SEO
app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// Middleware para parsear JSON y formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const publicDir = path.join(__dirname, '..', 'public');
const assetsDir = path.join(publicDir, 'assets');
const indexPath = path.join(publicDir, 'index.html');

// Caché inmutable de 1 año para bundles con hash de Vite (/assets/*)
// Permite a Cloudflare y al navegador cachear JS, CSS y WebP sin revalidar
app.use(
  '/assets',
  express.static(assetsDir, {
    maxAge: '1y',
    immutable: true,
    etag: true,
    fallthrough: false,
  })
);

// Archivos estáticos raíz (robots.txt, sitemap.xml, og-cover.jpg, logo.png, manifest)
// index: false garantiza que "/" pase por la inyección dinámica de SEO
app.use(
  express.static(publicDir, {
    index: false,
    maxAge: '1d',
    etag: true,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('robots.txt') || filePath.endsWith('sitemap.xml')) {
        res.setHeader('Cache-Control', 'public, max-age=3600');
      } else if (filePath.endsWith('.webmanifest')) {
        res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
    },
  })
);

// Ruta de salud
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', message: 'Server is healthy' });
});

// Rutas de la API
app.use('/api/contact', contactRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/campus', campusRoutes);
app.use('/api', chatRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/student-centers', studentCenterRoutes);
app.use('/api/radio', radioRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/settings', settingRoutes);

// Caché en memoria de index.html (recarga automática si cambia en disco)
let cachedIndexHtml = '';
let cachedIndexMtime = 0;

function loadIndexHtml(): string | null {
  try {
    const stat = fs.statSync(indexPath);
    if (!cachedIndexHtml || stat.mtimeMs !== cachedIndexMtime) {
      cachedIndexHtml = fs.readFileSync(indexPath, 'utf-8');
      cachedIndexMtime = stat.mtimeMs;
    }
    return cachedIndexHtml;
  } catch {
    return null;
  }
}

// SPA fallback con inyección SSR de metadatos SEO, JSON-LD y HTTP 404 real
app.get('*', (req: Request, res: Response, next: NextFunction) => {
  if (req.path.startsWith('/api/')) return next();

  const template = loadIndexHtml();
  if (!template) {
    return res.status(503).send('Frontend build not available');
  }

  const seo = getRouteSeo(req.path);
  const html = injectRouteSeoHtml(template, seo);

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  return res.status(seo.statusCode).send(html);
});

// Middleware para manejar errores 404 (API y assets inexistentes)
app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ message: 'Resource not found' });
  }
  return res.status(404).send('Not Found');
});

// Middleware para manejar errores globales
app.use((err: Error & { status?: number; statusCode?: number }, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    console.error(err.stack);
  }
  if (req.path.startsWith('/api/')) {
    return res.status(status).json({ message: status === 404 ? 'Resource not found' : 'Internal Server Error' });
  }
  return res.status(status).send(status === 404 ? 'Not Found' : 'Internal Server Error');
});

export default app;
