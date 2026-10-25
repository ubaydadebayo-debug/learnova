// Learnova — non-destructive sample-data sync
//
// Updates the academic-first sample subjects and courses defined in
// seed-data.js on an EXISTING database. Unlike `prisma:seed`, this script
// never deletes rows, so existing users, enrollments, progress and any
// locally created content are preserved.
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import {
  ADMIN_USER,
  buildCourseData,
  CATEGORIES,
  COURSES,
  daysAgo,
  DEV_PASSWORDS,
  INSTRUCTORS,
  STUDENTS,
} from './seed-data.js';

const prisma = new PrismaClient();

const BCRYPT_ROUNDS = 12;

function hashPassword(plain) {
  return bcrypt.hash(plain, BCRYPT_ROUNDS);
}

async function syncUsers() {
  console.log('Syncing users...');

  const users = [
    { profile: ADMIN_USER, password: DEV_PASSWORDS.admin, role: 'ADMIN' },
    ...INSTRUCTORS.map((profile) => ({
      profile,
      password: DEV_PASSWORDS.instructor,
      role: 'INSTRUCTOR',
    })),
    ...STUDENTS.map((profile) => ({
      profile,
      password: DEV_PASSWORDS.student,
      role: 'STUDENT',
    })),
  ];

  const ids = {};

  for (const { profile, password, role } of users) {
    const existing = await prisma.user.findUnique({ where: { email: profile.email } });

    if (existing) {
      const updated = await prisma.user.update({
        where: { email: profile.email },
        data: {
          firstName: profile.firstName,
          lastName: profile.lastName,
          role,
          status: 'ACTIVE',
          title: profile.title,
          bio: profile.bio,
        },
      });
      ids[profile.email] = updated.id;
      continue;
    }

    const created = await prisma.user.create({
      data: {
        ...profile,
        passwordHash: await hashPassword(password),
        role,
        status: 'ACTIVE',
      },
    });
    ids[profile.email] = created.id;
    await prisma.userPreference.create({ data: { userId: created.id } });
    console.log(`  created user ${profile.email}`);
  }

  return ids;
}

async function syncCategories() {
  console.log('Syncing subjects...');

  const ids = {};

  for (const category of CATEGORIES) {
    const data = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        icon: category.icon,
        description: category.description,
      },
      create: category,
    });
    ids[category.slug] = data.id;
  }

  return ids;
}

async function syncCourses(userIds, categoryIds) {
  console.log('Syncing courses...');

  const createdSlugs = [];

  for (const course of COURSES) {
    const payload = buildCourseData(course, {
      instructorId: userIds[course.instructorEmail],
      categoryId: categoryIds[course.categorySlug],
    });
    const { modules, ...scalars } = payload;

    const existing = await prisma.course.findUnique({ where: { slug: course.slug } });

    if (existing) {
      // Refresh metadata only. Modules are left untouched so existing
      // enrollments, progress and attempts stay valid.
      await prisma.course.update({ where: { slug: course.slug }, data: scalars });

      const moduleCount = await prisma.module.count({ where: { courseId: existing.id } });
      if (moduleCount === 0) {
        await prisma.module.createMany({
          data: modules.create.map((module) => ({
            title: module.title,
            position: module.position,
            description: module.description,
            courseId: existing.id,
          })),
        });
        console.log(`  added modules to ${course.slug}`);
      }
      continue;
    }

    await prisma.course.create({ data: payload });
    createdSlugs.push(course.slug);
    console.log(`  created course ${course.slug}`);
  }

  return createdSlugs;
}

async function syncSampleEnrollment() {
  console.log('Syncing sample enrollment...');

  const student = await prisma.user.findUnique({
    where: { email: STUDENTS[0].email },
  });
  const course = await prisma.course.findUnique({
    where: { slug: COURSES[0].slug },
  });

  if (!student || !course) return;

  const existing = await prisma.enrollment.findFirst({
    where: { studentId: student.id, courseId: course.id },
  });

  const enrollment =
    existing ??
    (await prisma.enrollment.create({
      data: { studentId: student.id, courseId: course.id, status: 'ACTIVE' },
    }));

  const lessonCount = await prisma.lesson.count({ where: { module: { courseId: course.id } } });
  const progressCount = await prisma.progress.count({
    where: { studentId: student.id, enrollmentId: enrollment.id },
  });

  if (lessonCount > 0 && progressCount === 0) {
    const firstLesson = await prisma.lesson.findFirstOrThrow({
      where: { module: { courseId: course.id } },
      orderBy: [{ position: 'asc' }],
    });

    await prisma.progress.create({
      data: {
        studentId: student.id,
        lessonId: firstLesson.id,
        enrollmentId: enrollment.id,
        completed: true,
        completedAt: daysAgo(1),
      },
    });
  }
}

async function main() {
  console.log('Syncing Learnova sample data (non-destructive)...');

  const userIds = await syncUsers();
  const categoryIds = await syncCategories();
  const createdSlugs = await syncCourses(userIds, categoryIds);
  await syncSampleEnrollment();

  const [categoryCount, courseCount] = await Promise.all([
    prisma.category.count(),
    prisma.course.count(),
  ]);

  console.log('');
  console.log('Sync complete ✅');
  console.log(`  Subjects seeded: ${CATEGORIES.length}`);
  console.log(`  Courses seeded:  ${COURSES.length}`);
  console.log(`  Newly created:   ${createdSlugs.length}`);
  console.log(`  Database totals: ${categoryCount} subjects, ${courseCount} courses`);
  console.log('');
  console.log('No existing rows were deleted.');
}

main()
  .catch((error) => {
    console.error('Sync failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
