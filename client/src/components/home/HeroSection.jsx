import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, LineChart, Sparkles } from 'lucide-react';
import { BRAND } from '../../constants';
import { MEDIA } from '../../constants/media';

const HEADLINE = BRAND.tagline.split('. ').map((line, index, lines) =>
  index < lines.length - 1 ? `${line}.` : line
);

const BENEFITS = [
  { icon: Compass, title: 'Structured Courses', text: 'Modules and guided lessons' },
  { icon: Sparkles, title: 'AI-Powered Tutor', text: 'Guidance that adapts to you' },
  { icon: LineChart, title: 'Visible Progress', text: 'See how far you have come' },
  { icon: Award, title: 'Certificates', text: 'Shareable proof of completion' },
];

const CTA_BASE =
  'btn-sheen group inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-base font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
const CTA_PRIMARY = `${CTA_BASE} bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark`;
const CTA_SECONDARY = `${CTA_BASE} border border-white/70 bg-white text-navy hover:bg-white/90`;

export default function HeroSection() {
  return (
    <section
      className="relative isolate flex min-h-[620px] w-full items-center overflow-hidden bg-navy sm:min-h-[680px] lg:min-h-[760px]"
      aria-labelledby="hero-heading"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -right-24 -top-28 h-[30rem] w-[30rem] rounded-full bg-primary/25 blur-3xl" />
        <div className="animate-drift absolute -bottom-32 -left-28 h-[26rem] w-[26rem] rounded-full bg-secondary/20 blur-3xl [animation-delay:-6s]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.45)_1px,transparent_0)] [background-size:26px_26px]" />
      </div>

      <div className="container-page relative pb-24 pt-20 sm:pt-24 lg:pb-28 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.22em] text-sky-300 sm:text-sm">
              Learn • Practice • Grow
            </p>

            <h1
              id="hero-heading"
              className="animate-hero-rise mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
              style={{ animationDelay: '90ms' }}
            >
              {HEADLINE.map((line, index) => (
                <span
                  key={line}
                  className={index === HEADLINE.length - 1 ? 'block text-blue-400' : 'block'}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="animate-hero-rise mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
              style={{ animationDelay: '140ms' }}
            >
              Master academic subjects, technology, and real-world skills with structured courses,
              personalized practice, and an AI tutor that helps you learn with confidence.
            </p>

            <div
              className="animate-hero-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: '190ms' }}
            >
              <Link to="/register" className={CTA_PRIMARY}>
                Start Learning
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link to="/courses" className={CTA_SECONDARY}>
                Explore Courses
              </Link>
            </div>
          </div>

          {/* Stock photo visual: learners studying together */}
          <div className="animate-photo-in relative hidden lg:block" style={{ animationDelay: '220ms' }}>
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-primary/40 via-sky-400/20 to-transparent blur-2xl" aria-hidden="true" />
            <div className="photo-frame relative aspect-[5/4] border border-white/15">
              <img src={MEDIA.heroLearning} alt="Students learning together with books and laptops" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
            </div>

            <div className="animate-float absolute -bottom-5 -left-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/95 px-4 py-3 shadow-xl backdrop-blur">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-navy">Personalised learning</p>
                <p className="text-xs text-navy/55">At your own pace, every day</p>
              </div>
            </div>
          </div>
        </div>

        <ul
          className="animate-hero-rise mt-14 grid gap-x-8 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          style={{ animationDelay: '240ms' }}
        >
          {BENEFITS.map((benefit) => (
            <li key={benefit.title} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-sky-300 backdrop-blur-sm">
                <benefit.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-white">{benefit.title}</p>
                <p className="mt-1 text-sm leading-snug text-white/65">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
