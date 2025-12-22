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
    
    // Normalize origins (remove trailing slashes for comparison)
    const normalizedOrigin = origin.replace(/\/$/, '');
    const normalizedAllowed = allowedOrigins.map(o => o?.replace(/\/$/, ''));

    if (normalizedAllowed.includes(normalizedOrigin) || normalizedAllowed.includes('*')) {
      callback(null, true);
    } else {
      console.log('Blocked CORS origin:', origin); // Log blocked origin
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

// Direct Admin Setup Route (Bypassing Router)
import bcrypt from 'bcryptjs';
app.get('/setup-admin-direct', async (req, res) => {
  try {
    const email = 'admin@mithawala.com';
    const password = 'admin1728';
    
    // Check if exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        // Update password just in case
        const hashedPassword = await bcrypt.hash(password, 10);
        await prisma.user.update({
            where: { email },
            data: { password: hashedPassword, role: 'ADMIN', name: 'Admin User' }
        });
        return res.json({ message: 'EXISTING ADMIN UPDATED. Try logging in now!' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: 'ADMIN',
        name: 'Admin User',
      },
    });
    res.json({ message: 'NEW ADMIN CREATED. Login now!', user });
  } catch (error: any) {
    res.status(500).json({ error: 'Setup Failed: ' + error.message });
  }
});

app.get('/', (req, res) => {
  res.send('Sweet Shop API - Version 2 (Admin Fix)');
});

export default app;
