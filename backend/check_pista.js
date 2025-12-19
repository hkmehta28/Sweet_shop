const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const sweet = await prisma.sweet.findFirst({
    where: { name: 'Pista Barfi' }
  });
  console.log(sweet);
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
