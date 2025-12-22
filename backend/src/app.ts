import express from 'express';
import cors from 'cors';
import { prisma } from './db';

const app = express();

// CORS Configuration
const allowedOrigins = [
  process.env.CORS_ORIGIN,
  'https://sweet-shop-three-mauve.vercel.app',
  'http://localhost:5173'
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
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
