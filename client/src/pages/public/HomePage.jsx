import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  LineChart,
  Check,
  GraduationCap,
  Compass,
  Sparkles,
  Quote,
} from 'lucide-react';
import Avatar from '../../components/common/Avatar';
import Button from '../../components/common/Button';
import Reveal from '../../components/common/Reveal';
import HeroSection from '../../components/home/HeroSection';
import ExploreSubjects from '../../components/home/ExploreSubjects';
import CourseCard from '../../components/courses/CourseCard';
import { useFetch } from '../../hooks/useFetch';
import { listCourses } from '../../services/courseService';
import { FEATURE_HIGHLIGHTS } from '../../constants';
import { MEDIA } from '../../constants/media';

const AI_TUTOR_FEATURES = [
  'Explain a difficult lesson',
  'Practice with questions',
  'Simplify complex topics',
  'Build a study plan',
  'Review your mistakes',
  'Prepare for assessments',
];

const AI_TUTOR_EXAMPLES = [
  {
    subject: 'Physics',
    question: "I don't understand Newton's second law. Can you explain it simply?",
    answer:
      'Of course — it says the acceleration of an object depends on the net force acting on it and its mass. Force = mass × acceleration, so a heavier object needs more force to accelerate the same way.',
  },
  {
    subject: 'Mathematics',
    question: 'Can you help me work out why a quadratic equation has two solutions?',
    answer:
      'Yes! A quadratic has the form ax² + bx + c = 0, so its graph crosses the x-axis up to twice. That is where the two solutions come from — shall we try one together?',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Compass,
    title: 'Create your account',
    text: 'Sign up free as a learner or instructor in under a minute.',
  },
  {
    step: '02',
    icon: BookOpen,
    title: 'Choose what you want to learn',
    text: 'Pick from academic subjects, technology, and skills built for real goals.',
  },
  {
    step: '03',
    icon: Sparkles,
    title: 'Learn, practice & ask questions',
    text: 'Work through lessons, test yourself, and ask the AI tutor whenever you are stuck.',
  },
  {
    step: '04',
    icon: LineChart,
    title: 'Track your progress',
    text: 'See how far you have come and keep building on your strengths.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Algebra used to be the subject I avoided. The step-by-step lessons and the AI tutor explaining things slowly finally made it click.',
    name: 'Nadia R.',
    role: 'Mathematics Student',
    avatar: MEDIA.people.nadia,
  },
  {
    quote:
      'I use Learnova for physics and chemistry revision. The quizzes are short enough to fit around school, and I can see my scores improving each week.',
    name: 'Tom W.',
    role: 'Secondary School Learner',
    avatar: MEDIA.people.tom,
  },
  {
    quote:
      'The English and writing courses helped me structure essays properly. I finished my course and used the certificate on my application.',
    name: 'Amara O.',
    role: 'University Student',
    avatar: MEDIA.people.amara,
  },
  {
    quote:
      'I started with computer science and moved into data science. Everything is structured, so I always know what to study next.',
    name: 'Grace H.',
    role: 'Technology Learner',
    avatar: MEDIA.people.grace,
  },
  {
    quote:
      'I publish my mathematics courses in a weekend and can see exactly which lessons my students find difficult.',
    name: 'Ada L.',
    role: 'Instructor',
    avatar: MEDIA.people.ada,
  },
];

function FeaturedCourses() {
  const featured = useFetch(() => listCourses({ sort: 'newest', limit: 6 }), []);

  return (
    <Reveal as="section" className="container-page py-20">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
            Featured Courses
          </p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Popular learning paths</h2>
        </div>
        <Link
          to="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
        >
          Explore all courses
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {featured.error && (
        <p className="text-sm text-navy/60">Featured courses are temporarily unavailable.</p>
      )}

      {featured.loading && !featured.data && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl border border-line bg-surface" />
          ))}
        </div>
      )}

      {!featured.loading && !featured.error && featured.data?.courses?.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.data.courses.map((course, index) => (
            <Reveal key={course.id} delay={(index % 3) * 90} className="h-full">
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      )}
    </Reveal>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Subjects */}
      <ExploreSubjects />

      {/* Featured courses */}
      <section className="bg-white">
        <div className="border-y border-line">
          <FeaturedCourses />
        </div>
      </section>

      {/* Why Learnova */}
      <Reveal as="section" className="container-page py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
            Why Learnova
          </p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Everything you need to learn with confidence
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_HIGHLIGHTS.map((feature, index) => (
            <Reveal
              key={feature.title}
              delay={(index % 3) * 80}
              className="card-lift group rounded-2xl border border-line bg-white p-6"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <feature.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mb-2 text-lg font-bold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-navy/60">{feature.description}</p>
            </Reveal>
          ))}
        </div>
      </Reveal>

      {/* AI Tutor */}
      <Reveal as="section" className="border-y border-line bg-white">
        <div className="container-page grid items-center gap-10 py-20 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
              Meet your AI Tutor
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Your personal tutor, whenever you need one.
            </h2>
            <p className="mt-4 max-w-lg text-navy/60">
              Learnova's AI Tutor helps you understand difficult concepts, practice questions,
              explain lessons in simpler language, and build study plans across your subjects.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {AI_TUTOR_FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 text-sm text-navy/80">
                  <Check className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link to="/ai-tutor" className="mt-8 inline-block">
              <Button variant="outline">
                Learn about the AI Tutor
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          <div className="rounded-2xl border border-line bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="photo-frame relative h-11 w-11 rounded-xl">
                <img src={MEDIA.sections.aiTutor} alt="AI Tutor" loading="lazy" />
              </span>
              <div>
                <p className="font-bold">Ask about any subject</p>
                <p className="text-xs text-navy/50">Adapts to your level</p>
              </div>
            </div>
            <div className="mt-6 space-y-6">
              {AI_TUTOR_EXAMPLES.map((example) => (
                <div key={example.subject} className="space-y-3">
                  <span className="inline-flex rounded-full bg-secondary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    {example.subject}
                  </span>
                  <div className="rounded-2xl rounded-bl-sm bg-surface p-4 text-sm text-navy/80">
                    {example.question}
                  </div>
                  <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-primary p-4 text-sm text-white">
                    {example.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* How it works */}
      <Reveal as="section" className="container-page py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
            How it works
          </p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            From interest to achievement in four steps
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item, index) => (
            <Reveal
              key={item.step}
              delay={index * 90}
              className="card-lift group rounded-2xl border border-line bg-background p-6"
            >
              <p className="mb-3 text-sm font-bold text-primary">{item.step}</p>
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mb-2 font-bold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-navy/60">{item.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/how-it-works"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            See the full journey
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>

      {/* Instructor CTA */}
      <Reveal as="section" className="border-y border-line bg-background">
        <div className="container-page grid items-center gap-10 py-20 lg:grid-cols-2">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <GraduationCap className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="max-w-2xl text-3xl font-extrabold sm:text-4xl">
              Share what you know. Teach on Learnova.
            </h2>
            <p className="mt-4 max-w-xl text-navy/60">
              Create structured courses, lessons, quizzes, and assignments that help learners
              understand, practice, and grow. Join the teachers, tutors, lecturers, and professionals
              already sharing their expertise.
            </p>
            <Link to="/register" className="mt-8">
              <Button size="lg" variant="secondary">
                Become an Instructor
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            </Link>
          </div>
          <div className="photo-frame animate-photo-in aspect-[4/3] border border-white/60">
            <img
              src={MEDIA.sections.instructorTeaching}
              alt="Instructor teaching and guiding learners"
              loading="lazy"
            />
          </div>
        </div>
      </Reveal>

      {/* Testimonials */}
      <Reveal as="section" className="container-page py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
            Loved by learners
          </p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">What learners say</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, index) => (
            <Reveal
              key={t.name}
              delay={(index % 3) * 90}
              as="figure"
              className="card-lift group h-full rounded-2xl border border-line bg-white p-6"
            >
              <Quote className="mb-4 h-6 w-6 text-primary/40" aria-hidden="true" />
              <blockquote className="text-sm leading-relaxed text-navy/70">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <Avatar src={t.avatar} name={t.name} className="h-10 w-10" />
                <div>
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-navy/50">{t.role}</p>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </Reveal>

      {/* Final CTA */}
      <Reveal as="section" className="relative isolate overflow-hidden bg-navy">
        <img
          src={MEDIA.sections.studySession}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70" />
        <div className="container-page flex flex-col items-center gap-5 py-20 text-center">
          <h2 className="max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
            Your learning journey starts here.
          </h2>
          <p className="max-w-xl text-lg text-white/75">
            Create a free account and start learning with Learnova today.
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary">
              Start Learning
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </Reveal>
    </>
  );
}
