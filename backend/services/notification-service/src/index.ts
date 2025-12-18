import express, { Express, Request, Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { notificationRoutes } from './routes/notifications';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spectrum_notifications';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB (Notification Service)'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.use('/api/notifications', notificationRoutes);

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'notification-service' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🔔 Notification Service running on port ${PORT}`);
});

