import express from 'express';
import cors from 'cors';
import { prisma } from './db';

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

import authRoutes from './routes/auth.routes';
import sweetsRoutes from './routes/sweets.routes';
import orderRoutes from './routes/orders.routes';

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sweets', sweetsRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
  res.send('Sweet Shop API');
});

export default app;
