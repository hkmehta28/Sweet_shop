
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding orders...');

  // 1. Get some sweets
  const sweets = await prisma.sweet.findMany({ take: 3 });
  if (sweets.length === 0) {
    console.log('No sweets found to create orders from.');
    return;
  }

  // 2. Create Orders
  const orders = [
    {
      guestName: 'John Doe',
      status: 'PENDING',
      items: [
        { sweetId: sweets[0].id, sweetName: sweets[0].name, price: sweets[0].price, quantity: 2 },
        { sweetId: sweets[1].id, sweetName: sweets[1].name, price: sweets[1].price, quantity: 1 }
      ]
    },
    {
      guestName: 'Jane Smith',
      status: 'COMPLETED',
      items: [
        { sweetId: sweets[2].id, sweetName: sweets[2].name, price: sweets[2].price, quantity: 5 }
      ]
    },
    {
      guestName: 'Alice Wonderland',
      status: 'CANCELLED',
      items: [
        { sweetId: sweets[0].id, sweetName: sweets[0].name, price: sweets[0].price, quantity: 1 }
      ]
    }
  ];

  for (const o of orders) {
    const total = o.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    await prisma.order.create({
      data: {
        guestName: o.guestName,
        total: total,
        status: o.status,
        items: {
          create: o.items
        }
      }
    });
    console.log(`Created order for ${o.guestName}`);
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
