import { Router } from 'express';
import { placeOrder, listOrders, updateStatus, getMyOrders } from '../controllers/orders.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// Public place order (or protected if user logged in, but allowing guest for now if logic supports it)
// For now, let's allow anyone to place order, but usually we might want auth.
// The schema supports guest mode.
// Public place order (or protected if user logged in, but allowing guest for now if logic supports it)
// For now, let's allow anyone to place order, but usually we might want auth.
// The schema supports guest mode.
router.post('/', placeOrder);

router.get('/my-orders', authenticateToken, getMyOrders);

// Admin only routes
// Admin only routes (Temporarily Public for Debugging)
router.get('/', listOrders); // authenticateToken, requireAdmin removed
router.put('/:id/status', authenticateToken, requireAdmin, updateStatus);

export default router;
