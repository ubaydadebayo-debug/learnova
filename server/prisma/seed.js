// Learnova — development seed
// DEVELOPMENT-ONLY credentials. Never use these accounts in production.
//
// This script RESETS the database and recreates development data.
// To refresh sample content on an existing database without deleting
// anything, run `npm run prisma:sync` instead (see prisma/sync.js).
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import {
  ADMIN_USER,
  buildCourseData,
  CATEGORIES,
  COURSES,
  DEV_PASSWORDS,
  INSTRUCTORS,
  STUDENTS,
} from './seed-data.js';

const prisma = new PrismaClient();

const BCRYPT_ROUNDS = 12;

async function hashPassword(plain) {
  return bcrypt.hash(plain, BCRYPT_ROUNDS);
}

async function main() {
  console.log('Cleaning existing development data...');

  // Delete in dependency order (children first).
  await prisma.aIMessage.deleteMany();
  await prisma.aIConversation.deleteMany();
  await prisma.studentAnswer.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.questionOption.deleteMany();
  await prisma.question.deleteMany();
  await prisma.submission.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.progress.deleteMany();
  await prisma.resource.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.module.deleteMany();
  await prisma.course.deleteMany();
  await prisma.category.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.userPreference.deleteMany();
  await prisma.user.deleteMany();

  console.log('Creating users...');

  const [adminHash, instructorHash, studentHash] = await Promise.all([
    hashPassword(DEV_PASSWORDS.admin),
    hashPassword(DEV_PASSWORDS.instructor),
    hashPassword(DEV_PASSWORDS.student),
  ]);

  await prisma.user.create({
    data: {
      ...ADMIN_USER,
      passwordHash: adminHash,
      status: 'ACTIVE',
    },
  });

  const instructorIds = {};
  for (const instructor of INSTRUCTORS) {
    const created = await prisma.user.create({
      data: {
        ...instructor,
        passwordHash: instructorHash,
        role: 'INSTRUCTOR',
        status: 'ACTIVE',
      },
    });
    instructorIds[instructor.email] = created.id;
  }

  const studentIds = [];
  for (const student of STUDENTS) {
    const created = await prisma.user.create({
      data: {
        ...student,
        passwordHash: studentHash,
        role: 'STUDENT',
        status: 'ACTIVE',
      },
    });
    studentIds.push(created.id);
    await prisma.userPreference.create({ data: { userId: created.id } });
  }

  console.log('Creating categories...');

  const categoryIds = {};
  for (const category of CATEGORIES) {
    const created = await prisma.category.create({ data: category });
    categoryIds[category.slug] = created.id;
  }

  console.log('Creating courses...');

  const courseIds = [];
  for (const course of COURSES) {
    const created = await prisma.course.create({
      data: buildCourseData(course, {
        instructorId: instructorIds[course.instructorEmail],
        categoryId: categoryIds[course.categorySlug],
      }),
    });
    courseIds.push(created.id);
  }

  console.log('Creating sample enrollment and progress (development only)...');

  const primaryCourseId = courseIds[0];
  const enrollment = await prisma.enrollment.create({
    data: {
      studentId: studentIds[0],
      courseId: primaryCourseId,
      status: 'ACTIVE',
    },
  });

  const firstLesson = await prisma.lesson.findFirstOrThrow({
    where: { module: { courseId: primaryCourseId } },
    orderBy: [{ position: 'asc' }],
  });

  await prisma.progress.create({
    data: {
      studentId: studentIds[0],
      lessonId: firstLesson.id,
      enrollmentId: enrollment.id,
      completed: true,
      completedAt: new Date(),
    },
  });

  console.log('Seeding complete ✅');
  console.log('');
  console.log(`Created ${CATEGORIES.length} subjects and ${COURSES.length} courses.`);
  console.log('');
  console.log('Development accounts (DEVELOPMENT-ONLY):');
  console.log('  Admin:       admin@learnova.local / Admin@123456');
  for (const instructor of INSTRUCTORS) {
    console.log(`  Instructor:  ${instructor.email} / ${DEV_PASSWORDS.instructor}`);
  }
  for (const student of STUDENTS) {
    console.log(`  Student:     ${student.email} / ${DEV_PASSWORDS.student}`);
  }
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
