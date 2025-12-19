import { Request, Response } from 'express';
import { createOrder, getOrders, updateOrderStatus, getUserOrders } from '../services/orders.service';

export const getMyOrders = async (req: any, res: Response) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const orders = await getUserOrders(userId);
    res.status(200).json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const placeOrder = async (req: Request, res: Response) => {
  console.log('Received Order Request:', JSON.stringify(req.body, null, 2));
  try {
    const order = await createOrder(req.body);
    res.status(201).json(order);
  } catch (error: any) {
    console.error('Order placement failed:', error);
    res.status(400).json({ error: error.message });
  }
};

export const listOrders = async (req: Request, res: Response) => {
  console.log('Fetching orders list...');
  try {
    const orders = await getOrders();
    console.log(`Found ${orders.length} orders`);
    res.status(200).json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateStatus = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const order = await updateOrderStatus(id, status);
    res.status(200).json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
