import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const shippingCosts = [
  { dayOfWeek: 'MONDAY', amount: 3 },
  { dayOfWeek: 'TUESDAY', amount: 3 },
  { dayOfWeek: 'WEDNESDAY', amount: 3 },
  { dayOfWeek: 'THURSDAY', amount: 3 },
  { dayOfWeek: 'FRIDAY', amount: 3.5 },
  { dayOfWeek: 'SATURDAY', amount: 4 },
  { dayOfWeek: 'SUNDAY', amount: 4.5 },
];

async function main() {
  for (const shippingCost of shippingCosts) {
    await prisma.shippingCost.upsert({
      where: {
        dayOfWeek: shippingCost.dayOfWeek,
      },
      update: {
        amount: shippingCost.amount,
      },
      create: shippingCost,
    });
  }

  const total = await prisma.shippingCost.count();
  console.log(`Se configuraron ${total} costos de envío.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
