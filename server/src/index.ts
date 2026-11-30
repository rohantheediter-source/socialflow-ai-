import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import fs from 'fs';
import { config } from './config/index.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import socialRoutes from './routes/socialRoutes.js';
import analyticsRoutes from './routes/analyticsRoutes.js';
import researchRoutes from './routes/researchRoutes.js';
import scriptRoutes from './routes/scriptRoutes.js';
import videoRoutes from './routes/videoRoutes.js';
import thumbnailRoutes from './routes/thumbnailRoutes.js';
import postRoutes from './routes/postRoutes.js';
import agentRoutes from './routes/agentRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import billingRoutes from './routes/billingRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

const app = express();

// Security and middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
  contentSecurityPolicy: false
}));

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(morgan('dev'));

// Ensure public upload directories exist
const publicDir = path.resolve(process.cwd(), 'public');
const uploadsDir = path.join(publicDir, 'uploads');
['audio', 'videos', 'thumbnails'].forEach(sub => {
  const dir = path.join(uploadsDir, sub);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});
app.use(express.static(publicDir));

// Health & System Info
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'SocialFlow AI Server',
    version: '1.0.0',
    integrations: config.getIntegrationsStatus(),
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/social', socialRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/research', researchRoutes);
app.use('/api/scripts', scriptRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/thumbnails', thumbnailRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/ai', aiRoutes);

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    stack: config.nodeEnv === 'development' ? err.stack : undefined
  });
});

// Serve production frontend assets if client dist exists
const clientDist = path.resolve(process.cwd(), '../client/dist');
const altClientDist = path.resolve(process.cwd(), 'client/dist');
const finalClientDist = fs.existsSync(clientDist) ? clientDist : (fs.existsSync(altClientDist) ? altClientDist : null);

if (finalClientDist) {
  app.use(express.static(finalClientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
      return next();
    }
    res.sendFile(path.join(finalClientDist, 'index.html'));
  });
}

const PORT = config.port;
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 SocialFlow AI Server running at http://localhost:${PORT}`);
  console.log(`⚡ Environment: ${config.nodeEnv}`);
  console.log(`🤖 AI Engine: Gemini ${config.geminiApiKey ? 'CONNECTED' : 'STANDBY'}`);
  console.log(`=======================================================`);
});

export default app;

