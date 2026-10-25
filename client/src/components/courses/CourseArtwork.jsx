import CategoryIcon from '../common/CategoryIcon';
import { cn } from '../../utils/cn';

const PALETTES = [
  'from-blue-100 via-sky-50 to-white',
  'from-violet-100 via-indigo-50 to-white',
  'from-emerald-100 via-teal-50 to-white',
  'from-amber-100 via-orange-50 to-white',
  'from-rose-100 via-pink-50 to-white',
  'from-cyan-100 via-sky-50 to-white',
];

const ACCENTS = [
  'text-blue-500/15',
  'text-violet-500/15',
  'text-emerald-500/15',
  'text-amber-500/15',
  'text-rose-500/15',
  'text-cyan-500/15',
];

function hashString(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 2147483647;
  }
  return Math.abs(hash);
}

export default function CourseArtwork({ category, className = '' }) {
  const key = category?.slug ?? category?.name ?? 'learnova';
  const seed = hashString(key);
  const palette = PALETTES[seed % PALETTES.length];
  const accent = ACCENTS[seed % ACCENTS.length];

  return (
    <div
      className={cn(
        'relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br',
        palette,
        className
      )}
    >
      <div aria-hidden="true" className="art-grid absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/50 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-white/40 blur-2xl"
      />
      <CategoryIcon
        name={category?.icon}
        className={cn(
          'absolute -bottom-7 -right-7 h-36 w-36 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-6',
          accent
        )}
      />

      <div className="relative flex flex-col items-center gap-2.5 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/70 bg-white/75 text-primary shadow-sm backdrop-blur transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105">
          <CategoryIcon name={category?.icon} className="h-7 w-7" />
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy/45">
          {category?.name ?? 'Learnova course'}
        </span>
      </div>
    </div>
  );
}
