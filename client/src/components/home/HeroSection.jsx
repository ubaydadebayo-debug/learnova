import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, LineChart, Sparkles } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import CategoryIcon from '../common/CategoryIcon';
import { BRAND } from '../../constants';

const HEADLINE = BRAND.tagline.split('. ').map((line, index, lines) =>
  index < lines.length - 1 ? `${line}.` : line
);

const HERO_SUBJECTS = [
  { name: 'Mathematics', icon: 'Sigma' },
  { name: 'Physics', icon: 'Atom' },
  { name: 'Chemistry', icon: 'FlaskConical' },
  { name: 'Biology', icon: 'Dna' },
  { name: 'Computer Science', icon: 'Code' },
  { name: 'English', icon: 'Languages' },
];

const BENEFITS = [
  { icon: Compass, title: 'Structured Courses', text: 'Modules and guided lessons' },
  { icon: Sparkles, title: 'AI-Powered Tutor', text: 'Guidance that adapts to you' },
  { icon: LineChart, title: 'Visible Progress', text: 'See how far you have come' },
  { icon: Award, title: 'Certificates', text: 'Shareable proof of completion' },
];

const CTA_BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-base font-semibold transition-all duration-200 ease-out hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
const CTA_PRIMARY = `${CTA_BASE} bg-primary text-white shadow-sm hover:bg-primary-dark`;
const CTA_OUTLINE = `${CTA_BASE} border border-line bg-white text-navy hover:bg-surface`;

export default function HeroSection() {
  const [heroFailed, setHeroFailed] = useState(false);

  return (
    <section
      className="relative isolate overflow-hidden bg-surface"
      aria-labelledby="hero-heading"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-40 top-32 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="container-page relative py-20 sm:py-24 lg:py-[6.5rem]">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:gap-12 xl:gap-16">
          <div>
            <p
              className="animate-hero-rise text-xs font-bold uppercase tracking-[0.18em] text-primary sm:text-sm"
              style={{ animationDelay: '40ms' }}
            >
              Learn • Practice • Grow
            </p>

            <h1
              id="hero-heading"
              className="animate-hero-rise mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.25rem] xl:text-6xl"
              style={{ animationDelay: '90ms' }}
            >
              {HEADLINE.map((line, index) => (
                <span
                  key={line}
                  className={
                    index === HEADLINE.length - 1 ? 'block text-primary' : 'block'
                  }
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="animate-hero-rise mt-6 max-w-[34rem] text-base leading-relaxed text-navy/65 sm:text-lg"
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
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link to="/courses" className={CTA_OUTLINE}>
                Explore Courses
              </Link>
            </div>
          </div>

          <div
            className="animate-hero-rise relative"
            style={{ animationDelay: '150ms' }}
          >
            <div className="group relative overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_28px_60px_-34px_rgba(15,23,42,0.4)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-primary/15 via-secondary/10 to-surface sm:aspect-[16/12] lg:aspect-[16/15]">
                {heroFailed ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.10)_1px,transparent_0)] [background-size:22px_22px]"
                    />
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-secondary/20 blur-3xl"
                />

                <div className="relative flex h-full flex-col items-center justify-center gap-7 p-8 text-center">
                  <div className="relative flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute h-32 w-32 rounded-full border border-primary/15"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute h-44 w-44 rounded-full border border-primary/10"
                    />
                    <span className="animate-hero-float flex h-20 w-20 items-center justify-center rounded-2xl border border-white/60 bg-white/80 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.55)] backdrop-blur">
                      <BrandMark className="h-12 w-auto" />
                    </span>
                  </div>

                  <div>
                    <p className="font-heading text-xl font-extrabold text-navy">
                      One platform. Every subject.
                    </p>
                    <p className="mx-auto mt-1.5 max-w-xs text-sm leading-relaxed text-navy/60">
                      From your first lesson to your certificate, learning stays structured and
                      clear.
                    </p>
                  </div>

                  <ul className="flex max-w-sm flex-wrap justify-center gap-2">
                    {HERO_SUBJECTS.map((subject) => (
                      <li
                        key={subject.name}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3 py-1.5 text-xs font-semibold text-navy/75 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:text-primary"
                      >
                        <CategoryIcon name={subject.icon} className="h-3.5 w-3.5 text-primary" />
                        {subject.name}
                      </li>
                    ))}
                  </ul>
                </div>
                  </>
                ) : (
                  <>
                    <img
                      src="/images/hero-learning.jpg"
                      alt="A student learning online at a bright desk with a laptop and notebook"
                      width={768}
                      height={768}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      onError={() => setHeroFailed(true)}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-navy/5 to-transparent"
                    />
                  </>
                )}
              </div>
            </div>

            <div className="absolute -bottom-6 left-4 right-4 sm:left-6 sm:right-auto sm:w-64 lg:-left-8">
              <div className="animate-hero-rise rounded-2xl border border-line bg-white/95 p-5 shadow-[0_20px_45px_-26px_rgba(15,23,42,0.5)] backdrop-blur-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3.5 font-heading text-base font-bold text-navy">
                  Learn with confidence
                </p>
                <p className="mt-1 text-sm text-navy/60">Courses • Practice • Progress</p>
              </div>
            </div>
          </div>
        </div>

        <ul
          className="animate-hero-rise mt-16 grid gap-x-8 gap-y-7 border-t border-line pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
          style={{ animationDelay: '240ms' }}
        >
          {BENEFITS.map((benefit) => (
            <li key={benefit.title} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <benefit.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-sm font-bold text-navy">{benefit.title}</p>
                <p className="mt-1 text-sm leading-snug text-navy/55">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
