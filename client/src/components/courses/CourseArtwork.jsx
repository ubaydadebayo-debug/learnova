import { subjectImage } from '../../constants/media';
import { cn } from '../../utils/cn';

// Stock PNG cover used whenever a course has no thumbnail of its own.
// The image is selected from the course category so it always matches the subject.
export default function CourseArtwork({ category, className = '' }) {
  const src = subjectImage(category?.slug);
  const label = category?.name ?? 'Learnova course';

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-navy', className)}>
      <img
        src={src}
        alt={`${label} course cover`}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
      <div aria-hidden="true" className="image-shade absolute inset-0" />
      <div className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-navy/45 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
        {label}
      </div>
    </div>
  );
}
