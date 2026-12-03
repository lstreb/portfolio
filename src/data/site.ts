export const site = {
  name: 'Laura Streb',
  initials: 'LS',
  role: 'Software developer',
  location: 'Porto Alegre, Brazil',
  highlight: 'software',
  github: 'https://github.com/lstreb',
  linkedin: 'https://www.linkedin.com/in/laurastreb',
  resumeFile: 'resume.pdf',
  resumeDownloadName: '[laura-streb]-resume.pdf',
  resumeUpdated: '[dec 2026]',

  profile: {
    stack: ['[ts]', '[java]', '[c++]'],
    basedIn: 'Porto Alegre',
  },

  about: {
    lead: "I love learning how things work and turning ideas into reality through code.",
    leadAccent: "I'm always curious about what's possible with technology.",
    paragraphs: [
      'As a Software Developer at SAP working on the Datasphere Catalog team, I contribute to innovative solutions in data management. My technical expertise encompasses Node.js, TypeScript, SQL and Java, which I also honed during my prior rotations in SAP’s Rotation Program, where I gained experience in the Datasphere Knowledge Graph and Deal Capture teams.',
      'Recognized for my performance, I was selected for SAP’s Germany Experience Award, where I got the chance to visit SAP’s headquarters. My goal is to continuously advance my technical skills while contributing to impactful projects in the tech industry.',
    ],
  },
};

export type PageId = 'home' | 'projects' | 'system' | 'books';

export const nav: { id: PageId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'system', label: 'System', href: '/system' },
  { id: 'books', label: 'Books', href: '/books' },
];
