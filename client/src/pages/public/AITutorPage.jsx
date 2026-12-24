import { Bot, MessageCircle, BookOpenCheck, ListChecks } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Reveal from '../../components/common/Reveal';
import { MEDIA } from '../../constants/media';

const capabilities = [
  {
    icon: MessageCircle,
    title: 'Explain',
    text: 'Get clear explanations of tricky lesson concepts.',
  },
  {
    icon: BookOpenCheck,
    title: 'Practice',
    text: 'Receive practice questions tailored to your level.',
  },
  {
    icon: ListChecks,
    title: 'Study Plans',
    text: 'Build a study plan that fits your goals and schedule.',
  },
];

export default function AITutorPage() {
  return (
    <section className="container-page py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Bot className="h-8 w-8" aria-hidden="true" />
          </span>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
            AI Tutor
          </p>
          <h1 className="mb-4 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            Personalized help whenever you need it
          </h1>
          <p className="mb-8 max-w-xl text-lg text-navy/60">
            Learnova's AI Tutor assists your learning with explanations, practice, quizzes, and
            study plans — always in step with your courses and lessons.
          </p>
          <Link to="/register">
            <Button size="lg">Meet Your AI Tutor</Button>
          </Link>
        </Reveal>

        <Reveal delay={120}>
          <div className="photo-frame animate-photo-in aspect-[4/3]">
            <img
              src={MEDIA.sections.aiTutor}
              alt="AI-powered learning and personalized study support"
            />
          </div>
        </Reveal>
      </div>

      <div className="mt-16 grid w-full gap-5 sm:grid-cols-3">
        {capabilities.map((c, index) => (
          <Reveal
            key={c.title}
            delay={index * 90}
            className="card-lift group rounded-2xl border border-line bg-white p-6"
          >
            <c.icon
              className="mb-3 h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
            <h2 className="mb-1 font-bold">{c.title}</h2>
            <p className="text-sm text-navy/60">{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
