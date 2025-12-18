import express, { Express, Request, Response } from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { approvalRoutes } from './routes/approvals';
import { routeRoutes } from './routes/routes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3004;

app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spectrum_approvals';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB (Approval Service)'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

app.use('/api/approvals', approvalRoutes);
app.use('/api/approvals/routes', routeRoutes);

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'approval-service' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Approval Service running on port ${PORT}`);
});

