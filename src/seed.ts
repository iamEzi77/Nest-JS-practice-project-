import { prisma } from './config/db.config';
import bcrypt from 'bcryptjs';

async function seed() {
  const password = process.env.PASSWORD || 'admin';
  const rounds = Number(process.env.ROUND) || 12;

  const encryptedPassword = await bcrypt.hash(password, rounds);

  await prisma.user.upsert({
    where: { email: 'admin@gmail.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@gmail.com',
      password: encryptedPassword,
      phone: '12487992',
      role: 'Admin',
    },
  });

  console.log('Seed ran successfully ✅');
}

seed()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
