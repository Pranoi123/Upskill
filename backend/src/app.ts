import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import path from 'path';
import { authLimiter, apiLimiter } from './middleware/rateLimit';

// Routes
import authRoutes from './routes/auth';
import roadmapRoutes from './routes/roadmap';
import courseRoutes from './routes/courses';
import quizRoutes from './routes/quiz';
import examRoutes from './routes/exam';
import certificateRoutes from './routes/certificates';
import badgeRoutes from './routes/badges';
import dashboardRoutes from './routes/dashboard';
import adminRoutes from './routes/admin';

const app = express();

// Security headers
app.use(helmet({ contentSecurityPolicy: false }));

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// HTTP → HTTPS in production
if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') return res.redirect(`https://${req.header('host')}${req.url}`);
    next();
  });
}

app.use(compression());
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Static certificate files
app.use('/storage', express.static(path.join(__dirname, '../storage')));

// Routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/roadmap', apiLimiter, roadmapRoutes);
app.use('/api/courses', apiLimiter, courseRoutes);
app.use('/api/quiz', apiLimiter, quizRoutes);
app.use('/api/exam', apiLimiter, examRoutes);
app.use('/api/certificates', apiLimiter, certificateRoutes);
app.use('/api/badges', apiLimiter, badgeRoutes);
app.use('/api/dashboard', apiLimiter, dashboardRoutes);
app.use('/api/admin', apiLimiter, adminRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message });
});

export default app;
