import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Briefcase, GraduationCap, Monitor } from 'lucide-react';
import { useFetch } from '../../hooks/useFetch';
import { listCategories } from '../../services/categoryService';
import { CATEGORY_GROUPS, FEATURED_SUBJECT_SLUGS, SUBJECT_BY_SLUG } from '../../constants';
import { MEDIA, subjectImage } from '../../constants/media';
import CategoryIcon from '../common/CategoryIcon';
import Reveal from '../common/Reveal';

const SECONDARY_GROUPS = CATEGORY_GROUPS.filter((group) => group.id !== 'academic');

const GROUP_ICONS = {
  academic: GraduationCap,
  technology: Monitor,
  skills: Briefcase,
};

function countLabel(count) {
  if (!count || count < 1) return null;
  return `${count} course${count === 1 ? '' : 's'}`;
}

export default function ExploreSubjects() {
  const { data, loading, error } = useFetch(() => listCategories(), []);

  const categoryBySlug = useMemo(() => {
    const map = new Map();
    for (const category of data?.categories ?? []) {
      map.set(category.slug, category);
    }
    return map;
  }, [data]);

  const resolve = (subject) => {
    if (!subject) return null;
    const live = categoryBySlug.get(subject.slug);
    return {
      slug: subject.slug,
      name: live?.name ?? subject.name,
      description: live?.description ?? subject.description,
      icon: live?.icon ?? subject.icon,
      count: live?._count?.courses ?? 0,
    };
  };

  const primaryCards = FEATURED_SUBJECT_SLUGS.map((slug) => resolve(SUBJECT_BY_SLUG[slug])).filter(
    Boolean
  );

  return (
    <Reveal as="section" className="container-page py-20" aria-labelledby="explore-heading">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-secondary">
          Explore Learnova
        </p>
        <h2 id="explore-heading" className="text-3xl font-extrabold sm:text-4xl">
          Learn what matters to you.
        </h2>
        <p className="mt-4 text-lg text-navy/60">
          From core academic subjects to technology and career skills, find structured learning
          paths designed to help you grow.
        </p>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
        </span>
        <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy/70">
          Core Subjects
        </h3>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>

      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: FEATURED_SUBJECT_SLUGS.length }).map((_, index) => (
            <div
              key={index}
              className="h-56 animate-pulse rounded-2xl border border-line bg-surface"
            />
          ))}
        </div>
      )}

      {!loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {primaryCards.map((subject) => {
            const courses = countLabel(subject.count);
            return (
              <Link
                key={subject.slug}
                to={`/courses?category=${subject.slug}`}
                className="group card-lift flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                  <img
                    src={subjectImage(subject.slug)}
                    alt={`${subject.name} learning resources`}
                    className="animate-photo-in h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div aria-hidden="true" className="image-shade absolute inset-0" />
                  <span className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-white/90 text-primary shadow-sm backdrop-blur">
                    <CategoryIcon name={subject.icon} className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h4 className="font-heading text-lg font-bold text-navy">{subject.name}</h4>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/60">
                    {subject.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    {courses ?? 'Browse subject'}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {error && (
        <p className="mt-6 text-sm text-navy/60">
          Subjects are temporarily unavailable — browse all courses to keep exploring.
        </p>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {SECONDARY_GROUPS.map((group) => {
          const GroupIcon = GROUP_ICONS[group.id] ?? BookOpen;
          return (
            <div key={group.id} className="rounded-2xl border border-line bg-white p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <GroupIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading font-bold text-navy">{group.label}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-navy/55">
                    {group.description}
                  </p>
                </div>
                <div className="photo-frame hidden h-14 w-24 shrink-0 rounded-xl sm:block">
                  <img
                    src={
                      group.id === 'technology'
                        ? MEDIA.subjects['computer-science']
                        : MEDIA.sections.instructorTeaching
                    }
                    alt={`${group.label} learning`}
                    loading="lazy"
                  />
                </div>
              </div>
              <ul className="grid gap-1 sm:grid-cols-2">
                {group.subjects.map((subject) => {
                  const resolved = resolve(subject);
                  return (
                    <li key={resolved.slug}>
                      <Link
                        to={`/courses?category=${resolved.slug}`}
                        className="group flex items-center gap-2.5 rounded-lg px-2 py-2 transition-all duration-200 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                      >
                        <CategoryIcon
                          name={resolved.icon}
                          className="h-4 w-4 shrink-0 text-primary/70"
                        />
                        <span className="text-sm font-medium text-navy/80 group-hover:text-primary">
                          {resolved.name}
                        </span>
                        {countLabel(resolved.count) && (
                          <span className="ml-auto text-xs tabular-nums text-navy/40">
                            {resolved.count}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
        >
          Browse all courses
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
