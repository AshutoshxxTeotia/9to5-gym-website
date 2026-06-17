import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const plans = await Promise.all([
    prisma.plan.upsert({
      where: { name: 'Starter' },
      update: {},
      create: {
        name: 'Starter',
        price: 999,
        durationDays: 30,
        features: JSON.stringify(['Access to gym floor', 'Locker access', '2 group classes/month']),
      },
    }),
    prisma.plan.upsert({
      where: { name: 'Pro' },
      update: {},
      create: {
        name: 'Pro',
        price: 1999,
        durationDays: 30,
        features: JSON.stringify(['Full gym access', 'Unlimited group classes', 'Personal trainer (1 session)', 'Nutrition guide']),
      },
    }),
    prisma.plan.upsert({
      where: { name: 'Elite' },
      update: {},
      create: {
        name: 'Elite',
        price: 3499,
        durationDays: 30,
        features: JSON.stringify(['VIP gym access', 'Unlimited classes', '4 PT sessions/month', 'Diet consultation', 'Priority booking', 'Guest passes (2)']),
      },
    }),
  ]);

  console.log(`Created ${plans.length} plans`);

  const adminPassword = await bcrypt.hash('Admin@9to5', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@9to5gym.com' },
    update: {},
    create: {
      name: '9to5 Admin',
      email: 'admin@9to5gym.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  console.log(`Admin user: ${admin.email}`);
  console.log('Seed complete!');
}

main().catch(console.error).finally(() => prisma.$disconnect());
