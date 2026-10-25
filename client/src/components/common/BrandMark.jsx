import { cn } from '../../utils/cn';

export default function BrandMark({ className = 'h-8 w-8', alt = 'Learnova logo' }) {
  return (
    <img
      src="/images/logo-mark.png"
      alt={alt}
      width={512}
      height={436}
      className={cn('object-contain', className)}
      aria-hidden="true"
      focusable="false"
    />
  );
}
