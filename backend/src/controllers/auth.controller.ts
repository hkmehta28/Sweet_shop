import { Request, Response } from 'express';
import { registerUser, loginUser } from '../services/auth.service';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;
    const user = await registerUser(email, password, name);
    res.status(201).json(user);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const token = await loginUser(email, password);
    res.status(200).json({ token });
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
};

// Temporary Admin Creation Endpoint
import { prisma } from '../db';
import bcrypt from 'bcryptjs';

export const setupAdmin = async (req: Request, res: Response) => {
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
        return res.json({ message: 'Admin user updated successfully. Login with admin@mithawala.com / admin1728' });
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
    res.json({ message: 'Admin user created successfully. Login with admin@mithawala.com / admin1728', user });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
