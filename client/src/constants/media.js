// Curated stock PNG assets used across Learnova.
// Every asset is chosen to match the section or subject it appears beside.

export const MEDIA = {
  heroLearning: '/images/hero/learning.png',
  sections: {
    aiTutor: '/images/sections/ai-tutor.png',
    instructorTeaching: '/images/sections/instructor-teaching.png',
    studySession: '/images/sections/study-session.png',
    aboutLearning: '/images/sections/about-learning.png',
    howItWorks: '/images/sections/how-it-works.png',
    contactSupport: '/images/sections/contact-support.png',
    certificates: '/images/sections/certificates.png',
  },
  subjects: {
    mathematics: '/images/subjects/mathematics.png',
    'english-language': '/images/subjects/english-language.png',
    physics: '/images/subjects/physics.png',
    chemistry: '/images/subjects/chemistry.png',
    biology: '/images/subjects/biology.png',
    'computer-science': '/images/subjects/computer-science.png',
  },
  people: {
    'ada-lovelace': '/images/people/instructor-ada.png',
    'alan-turing': '/images/people/instructor-alan.png',
    'isaac-newton': '/images/people/instructor-isaac.png',
    'rosalind-franklin': '/images/people/instructor-rosalind.png',
    nadia: '/images/people/student-nadia.png',
    tom: '/images/people/student-tom.png',
    amara: '/images/people/student-amara.png',
    grace: '/images/people/student-grace.png',
    ada: '/images/people/student-ada.png',
  },
  avatars: [
    '/images/people/avatar-1.png',
    '/images/people/avatar-2.png',
    '/images/people/avatar-3.png',
    '/images/people/avatar-4.png',
    '/images/people/avatar-5.png',
    '/images/people/avatar-6.png',
    '/images/people/avatar-7.png',
    '/images/people/avatar-8.png',
  ],
};

const SUBJECT_FALLBACKS = {
  'further-mathematics': MEDIA.subjects.mathematics,
  economics: MEDIA.subjects.mathematics,
  geography: MEDIA.sections.aboutLearning,
  government: MEDIA.sections.aboutLearning,
  literature: MEDIA.subjects['english-language'],
  'web-development': MEDIA.subjects['computer-science'],
  programming: MEDIA.subjects['computer-science'],
  'data-science': MEDIA.subjects['computer-science'],
  'artificial-intelligence': MEDIA.sections.aiTutor,
  cybersecurity: MEDIA.subjects['computer-science'],
  business: MEDIA.sections.instructorTeaching,
  entrepreneurship: MEDIA.sections.instructorTeaching,
  design: MEDIA.subjects['computer-science'],
  'digital-marketing': MEDIA.sections.instructorTeaching,
  'career-skills': MEDIA.sections.studySession,
};

export function subjectImage(slug) {
  return MEDIA.subjects[slug] ?? SUBJECT_FALLBACKS[slug] ?? MEDIA.sections.studySession;
}

export function courseCover(slug) {
  return `/images/courses/${slug}.png`;
}

export function avatarForName(name = '') {
  const key = String(name)
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .trim();

  if (key.includes('ada lovelace') || key.includes('ada l.')) return MEDIA.people['ada-lovelace'];
  if (key.includes('alan turing')) return MEDIA.people['alan-turing'];
  if (key.includes('isaac newton')) return MEDIA.people['isaac-newton'];
  if (key.includes('rosalind franklin')) return MEDIA.people['rosalind-franklin'];
  if (key.includes('nadia')) return MEDIA.people.nadia;
  if (key.includes('tom')) return MEDIA.people.tom;
  if (key.includes('amara')) return MEDIA.people.amara;
  if (key.includes('grace')) return MEDIA.people.grace;
  if (key.includes('ada')) return MEDIA.people.ada;

  let hash = 0;
  for (let index = 0; index < key.length; index += 1) {
    hash = (hash * 31 + key.charCodeAt(index)) % 2147483647;
  }
  return MEDIA.avatars[Math.abs(hash) % MEDIA.avatars.length];
}
