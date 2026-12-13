import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear old data in dependency order so the seed can be re-run safely
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.team.deleteMany();
  await prisma.category.deleteMany();
  await prisma.shippingRate.deleteMany();

  const jersey = await prisma.category.create({ data: { name: 'jersey' } });
  const scarf = await prisma.category.create({ data: { name: 'scarf' } });

  const barca = await prisma.team.create({ data: { name: 'FC Barcelona', country: 'Spain' } });
  const usma = await prisma.team.create({ data: { name: 'USM Alger', country: 'Algeria' } });

  await prisma.product.create({
    data: {
      slug: 'barca-home-jersey-2026',
      name: 'Home Jersey 2026',
      description: 'Classic home jersey with a slim fit.',
      priceDa: 6500,
      imageUrls: [],
      teamId: barca.id,
      categoryId: jersey.id,
      variants: {
        create: [
          { sku: 'BAR-H26-M', size: 'M', stock: 5 },
          { sku: 'BAR-H26-L', size: 'L', stock: 0 },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      slug: 'usma-supporter-scarf',
      name: 'Supporter Scarf',
      description: 'Warm knitted scarf for match days.',
      priceDa: 1500,
      imageUrls: [],
      teamId: usma.id,
      categoryId: scarf.id,
      variants: {
        create: [{ sku: 'USM-SC-OS', size: 'One size', stock: 20 }],
      },
    },
  });

  await prisma.shippingRate.createMany({
    data: [
      { wilaya: 16, name: 'Alger', feeDa: 500 },
      { wilaya: 31, name: 'Oran', feeDa: 800 },
      { wilaya: 25, name: 'Constantine', feeDa: 800 },
    ],
  });

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());