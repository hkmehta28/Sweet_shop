import { prisma } from './db';

async function main() {
  const users = await prisma.user.findMany();
  console.log('All Users:', users);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
