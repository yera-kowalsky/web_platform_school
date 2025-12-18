import express, { Express, Request, Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { requestRoutes } from './routes/requests';
import { requestTypeRoutes } from './routes/requestTypes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spectrum_requests';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB (Request Service)'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.use('/api/requests', requestRoutes);
app.use('/api/requests/types', requestTypeRoutes);

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'request-service' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`📋 Request Service running on port ${PORT}`);
});

