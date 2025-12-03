import { prisma } from './config/db.config';
import bcrypt from 'bcryptjs';

async function seed() {
  const password = process.env.PASSWORD || 'admin';
  const rounds = Number(process.env.ROUND) || 12;

  const encryptedPassword = await bcrypt.hash(password, rounds);

  // Create Admin user
  const admin = await prisma.user.upsert({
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

  console.log('✓ Admin user created/updated');

  // Create Instructor user
  const instructor = await prisma.user.upsert({
    where: { email: 'instructor@test.com' },
    update: {},
    create: {
      name: 'John Instructor',
      email: 'instructor@test.com',
      password: encryptedPassword,
      phone: '1234567890',
      role: 'instructor',
    },
  });

  console.log('✓ Instructor user created/updated');

  // Create Student users
  const student1 = await prisma.user.upsert({
    where: { email: 'student@test.com' },
    update: {},
    create: {
      name: 'Alice Student',
      email: 'student@test.com',
      password: await bcrypt.hash('password123', rounds),
      phone: '9876543210',
      role: 'student',
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: 'student2@test.com' },
    update: {},
    create: {
      name: 'Bob Student',
      email: 'student2@test.com',
      password: await bcrypt.hash('password123', rounds),
      phone: '9876543211',
      role: 'student',
    },
  });

  console.log('✓ Student users created/updated');

  // Create test courses
  const course1 = await prisma.course.upsert({
    where: { courseCode: 'CS101' },
    update: {},
    create: {
      courseCode: 'CS101',
      courseName: 'Introduction to Programming',
      instructorId: instructor.id,
    },
  });

  const course2 = await prisma.course.upsert({
    where: { courseCode: 'CS102' },
    update: {},
    create: {
      courseCode: 'CS102',
      courseName: 'Data Structures',
      instructorId: instructor.id,
    },
  });

  const course3 = await prisma.course.upsert({
    where: { courseCode: 'CS201' },
    update: {},
    create: {
      courseCode: 'CS201',
      courseName: 'Algorithms',
      instructorId: instructor.id,
    },
  });

  console.log('✓ Test courses created/updated');
  console.log('\nSeed ran successfully ✅');
  console.log('\nTest credentials:');
  console.log('- Admin: admin@gmail.com / admin');
  console.log('- Instructor: instructor@test.com / admin');
  console.log('- Student: student@test.com / password123');
  console.log('- Student2: student2@test.com / password123');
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

