import express, { Express, Request, Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { analyticsRoutes } from './routes/analytics';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3006;

app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spectrum_analytics';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB (Analytics Service)'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.use('/api/analytics', analyticsRoutes);

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'analytics-service' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`📊 Analytics Service running on port ${PORT}`);
});

