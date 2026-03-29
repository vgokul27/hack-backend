import express from 'express';
import cors from 'cors';
import newsRoutes from './routes/newsRoutes.js';
import { notFoundHandler, globalErrorHandler } from './middlewares/errorHandlers.js';

const app = express();

const corsOptions = {
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
};

app.use(cors(corsOptions));
app.use(express.json());

app.get('/health', (_req, res) => {
  return res.status(200).json({ status: 'ok' });
});

app.use('/api', newsRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;
