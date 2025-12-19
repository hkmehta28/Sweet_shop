import { prisma } from '../db';

export const createOrder = async (data: any) => {
  const { items, ...orderData } = data;

  // Use transaction to ensure inventory is updated and order is created atomically
  return await prisma.$transaction(async (tx) => {
    // 1. Create the order
    const order = await tx.order.create({
      data: {
        ...orderData,
        items: {
          create: items.map((item: any) => ({
             sweetId: item.sweetId,
             sweetName: item.sweetName,
             price: item.price,
             quantity: item.quantity
          }))
        }
      },
      include: { items: true }
    });

    // 2. Validate and Update inventory for each item
    for (const item of items) {
      const sweet = await tx.sweet.findUnique({ where: { id: item.sweetId } });
      
      if (!sweet) {
        throw new Error(`Item '${item.sweetName}' is no longer available.`);
      }
      
      if (sweet.quantity < item.quantity) {
        throw new Error(`Insufficient stock for '${item.sweetName}'. Available: ${sweet.quantity}`);
      }

      await tx.sweet.update({
        where: { id: item.sweetId },
        data: { quantity: { decrement: item.quantity } }
      });
    }

    return order;
  });
};

export const getOrders = async () => {
  return await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: 'desc' }
  });
};

export const updateOrderStatus = async (id: number, status: string) => {
  return await prisma.order.update({
    where: { id },
    data: { status }
  });
};

export const getUserOrders = async (userId: number) => {
  return await prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: 'desc' }
  });
};
