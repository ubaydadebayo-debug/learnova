import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, LineChart, Sparkles } from 'lucide-react';
import { BRAND } from '../../constants';

const HEADLINE = BRAND.tagline.split('. ').map((line, index, lines) =>
  index < lines.length - 1 ? `${line}.` : line
);

const SLIDES = [
  {
    src: '/images/hero/hero-academic.jpg',
    position: '68% center',
  },
  {
    src: '/images/hero/hero-technology.jpg',
    position: '72% center',
  },
  {
    src: '/images/hero/hero-study.jpg',
    position: '70% center',
  },
];

const BENEFITS = [
  { icon: Compass, title: 'Structured Courses', text: 'Modules and guided lessons' },
  { icon: Sparkles, title: 'AI-Powered Tutor', text: 'Guidance that adapts to you' },
  { icon: LineChart, title: 'Visible Progress', text: 'See how far you have come' },
  { icon: Award, title: 'Certificates', text: 'Shareable proof of completion' },
];

const CTA_BASE =
  'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-base font-semibold transition-all duration-200 ease-out hover:shadow-lg active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
const CTA_PRIMARY = `${CTA_BASE} bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark`;
const CTA_SECONDARY = `${CTA_BASE} border border-white/70 bg-white text-navy hover:bg-white/90`;

const SLIDE_INTERVAL = 5500;

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReducedMotion(event.matches);

    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  return reducedMotion;
}

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDES.length);
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section
      className="relative isolate flex min-h-[620px] w-full items-center overflow-hidden bg-navy sm:min-h-[680px] lg:min-h-[760px]"
      aria-labelledby="hero-heading"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            aria-hidden="true"
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
            style={{ objectPosition: slide.position }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity ease-out ${
              reducedMotion ? 'duration-0' : 'duration-[850ms]'
            } ${activeSlide === index ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/60 sm:via-navy/60 sm:to-navy/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/70 via-transparent to-transparent"
      />

      <div className="container-page relative pb-24 pt-20 sm:pt-24 lg:pb-28 lg:pt-28">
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
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link to="/courses" className={CTA_SECONDARY}>
              Explore Courses
            </Link>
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

      <div className="absolute inset-x-0 bottom-6 sm:bottom-8">
        <div className="container-page">
          <div className="flex items-center gap-2" role="group" aria-label="Hero slides">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Show hero slide ${index + 1}`}
                aria-current={activeSlide === index ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  activeSlide === index
                    ? 'w-8 bg-blue-400'
                    : 'w-2.5 bg-white/45 hover:bg-white/70'
                }`}
              >
                <span className="sr-only">{`Hero slide ${index + 1}`}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
