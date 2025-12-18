import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { createProxyMiddleware } from 'http-proxy-middleware';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { authenticateToken } from './middleware/auth';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'api-gateway' });
});

// Service URLs
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:3002';
const REQUEST_SERVICE_URL = process.env.REQUEST_SERVICE_URL || 'http://localhost:3003';
const APPROVAL_SERVICE_URL = process.env.APPROVAL_SERVICE_URL || 'http://localhost:3004';
const NOTIFICATION_SERVICE_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3005';
const ANALYTICS_SERVICE_URL = process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3006';

// Auth routes (no authentication required)
app.use('/api/auth', createProxyMiddleware({
  target: AUTH_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/auth': '/api/auth'
  }
}));

// User routes (authentication required)
app.use('/api/users', authenticateToken, createProxyMiddleware({
  target: USER_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/users': '/api/users'
  }
}));

// Request routes (authentication required)
app.use('/api/requests', authenticateToken, createProxyMiddleware({
  target: REQUEST_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/requests': '/api/requests'
  }
}));

// Approval routes (authentication required)
app.use('/api/approvals', authenticateToken, createProxyMiddleware({
  target: APPROVAL_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/approvals': '/api/approvals'
  }
}));

// Notification routes (authentication required)
app.use('/api/notifications', authenticateToken, createProxyMiddleware({
  target: NOTIFICATION_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/notifications': '/api/notifications'
  }
}));

// Analytics routes (authentication required, admin only)
app.use('/api/analytics', authenticateToken, createProxyMiddleware({
  target: ANALYTICS_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api/analytics': '/api/analytics'
  }
}));

// Error handling
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('API Gateway Error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Not found',
    message: `Route ${req.path} not found`
  });
});

app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
  console.log(`📡 Proxying to services:`);
  console.log(`   - Auth: ${AUTH_SERVICE_URL}`);
  console.log(`   - User: ${USER_SERVICE_URL}`);
  console.log(`   - Request: ${REQUEST_SERVICE_URL}`);
  console.log(`   - Approval: ${APPROVAL_SERVICE_URL}`);
  console.log(`   - Notification: ${NOTIFICATION_SERVICE_URL}`);
  console.log(`   - Analytics: ${ANALYTICS_SERVICE_URL}`);
});

