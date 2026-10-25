import {
  GraduationCap,
  BookOpen,
  Bot,
  Compass,
  Sparkles,
  LineChart,
  Award,
  Users,
} from 'lucide-react';

export const BRAND = {
  name: 'Learnova',
  tagline: 'Learn Smarter. Grow Further.',
};

export const COLORS = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  navy: '#0F172A',
  background: '#F8FAFC',
  white: '#FFFFFF',
  secondary: '#3B82F6',
  success: '#16A34A',
  warning: '#F59E0B',
  error: '#DC2626',
  border: '#E2E8F0',
};

export const NAV_LINKS = [
  { label: 'Courses', to: '/courses' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'AI Tutor', to: '/ai-tutor' },
  { label: 'About', to: '/about' },
];

export const CATEGORY_GROUPS = [
  {
    id: 'academic',
    label: 'Academic Subjects',
    description: 'School and university subjects taught with clear structure.',
    subjects: [
      { name: 'Mathematics', slug: 'mathematics', icon: 'Sigma', description: 'Algebra, functions, and confident problem solving.' },
      { name: 'English Language', slug: 'english-language', icon: 'Languages', description: 'Grammar, vocabulary, reading, and clear writing.' },
      { name: 'Physics', slug: 'physics', icon: 'Atom', description: 'Motion, forces, energy, and the laws that explain how things move.' },
      { name: 'Chemistry', slug: 'chemistry', icon: 'FlaskConical', description: 'Atomic structure, bonding, equations, and reactions.' },
      { name: 'Biology', slug: 'biology', icon: 'Dna', description: 'Cells, genetics, and how living systems work.' },
      { name: 'Further Mathematics', slug: 'further-mathematics', icon: 'FunctionSquare', description: 'Calculus, statistics, and proof-based reasoning.' },
      { name: 'Economics', slug: 'economics', icon: 'TrendingUp', description: 'Microeconomics, macroeconomics, and how markets work.' },
      { name: 'Geography', slug: 'geography', icon: 'Globe', description: 'Physical geography, maps, climate, and place.' },
      { name: 'Government', slug: 'government', icon: 'Landmark', description: 'Political systems, institutions, and civic life.' },
      { name: 'Literature', slug: 'literature', icon: 'BookOpenText', description: 'Novels, poetry, drama, and close reading.' },
    ],
  },
  {
    id: 'technology',
    label: 'Technology',
    description: 'Computing and digital skills for the modern world.',
    subjects: [
      { name: 'Computer Science', slug: 'computer-science', icon: 'Code', description: 'Computational thinking, algorithms, and digital concepts.' },
      { name: 'Web Development', slug: 'web-development', icon: 'Monitor', description: 'Build accessible, modern websites and web apps.' },
      { name: 'Programming', slug: 'programming', icon: 'Braces', description: 'Learn to write clear, working programs.' },
      { name: 'Data Science', slug: 'data-science', icon: 'Database', description: 'Analyse data and build evidence-based conclusions.' },
      { name: 'Artificial Intelligence', slug: 'artificial-intelligence', icon: 'Brain', description: 'How intelligent systems work and how to build them.' },
      { name: 'Cybersecurity', slug: 'cybersecurity', icon: 'ShieldCheck', description: 'Protect systems, data, and users from threats.' },
    ],
  },
  {
    id: 'skills',
    label: 'Skills & Career',
    description: 'Professional, creative, and career-ready capabilities.',
    subjects: [
      { name: 'Business', slug: 'business', icon: 'Briefcase', description: 'Management, finance, and organisational skills.' },
      { name: 'Entrepreneurship', slug: 'entrepreneurship', icon: 'Lightbulb', description: 'Turn an idea into a viable business.' },
      { name: 'Design', slug: 'design', icon: 'Palette', description: 'Visual design, UX, and creative problem solving.' },
      { name: 'Digital Marketing', slug: 'digital-marketing', icon: 'Megaphone', description: 'Reach audiences and run effective campaigns.' },
      { name: 'Career Skills', slug: 'career-skills', icon: 'Presentation', description: 'Communication, study habits, and interview readiness.' },
    ],
  },
];

export const ALL_SUBJECTS = CATEGORY_GROUPS.flatMap((group) =>
  group.subjects.map((subject) => ({ ...subject, groupId: group.id, groupLabel: group.label }))
);

export const SUBJECT_BY_SLUG = ALL_SUBJECTS.reduce((acc, subject) => {
  acc[subject.slug] = subject;
  return acc;
}, {});

export const FEATURED_SUBJECT_SLUGS = [
  'mathematics',
  'english-language',
  'physics',
  'chemistry',
  'biology',
  'computer-science',
];

export const API_BASE_URL = '/api';

export const FEATURE_HIGHLIGHTS = [
  {
    icon: Compass,
    title: 'Structured Courses',
    description: 'Learn through clear modules and guided lessons designed to build real skills.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Tutor',
    description: 'Get personalized guidance that adapts to your level whenever you need help.',
  },
  {
    icon: LineChart,
    title: 'Visible Progress',
    description: 'Track your learning journey and see exactly how far you have come.',
  },
  {
    icon: Award,
    title: 'Certificates',
    description: 'Earn shareable certificates when you complete a course.',
  },
  {
    icon: BookOpen,
    title: 'Practice & Quizzes',
    description: 'Reinforce what you learn with quizzes and hands-on assignments.',
  },
  {
    icon: Users,
    title: 'Learn With Community',
    description: 'Join a platform built by educators and trusted by learners.',
  },
];

export { GraduationCap, Bot };