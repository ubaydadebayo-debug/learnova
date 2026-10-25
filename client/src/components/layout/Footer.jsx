import { Link } from 'react-router-dom';
import BrandMark from '../common/BrandMark';
import { BRAND, FEATURED_SUBJECT_SLUGS, NAV_LINKS, SUBJECT_BY_SLUG } from '../../constants';
import { useAuth } from '../../context/AuthContext';
import { dashboardPathFor } from '../../utils/roles';

const SUBJECT_FOOTER_LABELS = {
  mathematics: 'Mathematics',
  'english-language': 'English',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  'computer-science': 'Computer Science',
};

const SUBJECT_LINKS = FEATURED_SUBJECT_SLUGS.map((slug) => ({
  label: SUBJECT_FOOTER_LABELS[slug] ?? SUBJECT_BY_SLUG[slug]?.name ?? slug,
  to: `/courses?category=${slug}`,
}));

const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/about' },
  { label: 'Terms of Service', to: '/about' },
];

export default function Footer() {
  const { user } = useAuth();

  const accountLinks = [
    { label: 'Log In', to: '/login' },
    { label: 'Register', to: '/register' },
    { label: 'Dashboard', to: user ? dashboardPathFor(user.role) : '/login' },
  ];

  const footerGroups = [
    { heading: 'Learning', items: NAV_LINKS },
    { heading: 'Subjects', items: SUBJECT_LINKS },
    { heading: 'Account', items: accountLinks },
    { heading: 'Legal', items: LEGAL_LINKS },
  ];

  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <BrandMark className="h-7 w-7 text-primary" />
            <span className="font-heading text-lg font-extrabold text-navy">{BRAND.name}</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-navy/60">
            {BRAND.tagline} Academic subjects, technology, and real-world skills in one AI-powered
            learning platform.
          </p>
        </div>

        {footerGroups.map((group) => (
          <nav key={group.heading} aria-label={group.heading}>
            <h3 className="mb-3 text-sm font-semibold text-navy">{group.heading}</h3>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-navy/60 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-sm text-navy/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p>Learn Smarter. Grow Further.</p>
        </div>
      </div>
    </footer>
  );
}
