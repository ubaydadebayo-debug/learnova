import { useState } from 'react';
import { avatarForName } from '../../constants/media';
import { cn } from '../../utils/cn';

// Circular portrait avatar backed by curated stock PNG photos.
// Falls back to initials only if the image cannot be loaded.
export default function Avatar({ name = '', src, className = '', alt }) {
  const [failed, setFailed] = useState(false);
  const resolved = failed ? null : src || avatarForName(name);
  const initials = String(name || 'U')
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'U';

  return (
    <span
      className={cn(
        'inline-flex shrink-0 overflow-hidden rounded-full bg-primary/10 ring-1 ring-primary/10',
        className
      )}
    >
      {resolved ? (
        <img
          src={resolved}
          alt={alt ?? (name ? `${name}'s avatar` : 'User avatar')}
          className="avatar-photo"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-xs font-bold text-primary">
          {initials}
        </span>
      )}
    </span>
  );
}
