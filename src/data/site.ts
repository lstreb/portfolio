// Your personal details. Used by the header, hero, footer and page titles.
// Replace every value in [brackets] with your own.

export const site = {
  name: '[Your Name]',
  initials: 'YN',
  role: 'Software developer',
  location: '[City, Country]',
  // Hero line: "builds <highlight> with care for the details."
  highlight: '[what you build]',
  intro:
    '[One or two sentences on your technical interests and professional focus — the layer of the stack you love and the kind of teams you do your best work in.]',
  email: 'hello@yourdomain.dev',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-username',
  // Put your PDF at public/resume.pdf — the download button turns on by itself.
  resumeFile: 'resume.pdf',
  resumeDownloadName: '[your-name]-resume.pdf',
  resumeUpdated: '[Mmm YYYY]',

  // Shown in the hero's "profile.ts" card.
  profile: {
    focus: ['[area]', '[area]'],
    stack: ['[tech]', '[tech]'],
    basedIn: '[City]',
    currently: '[Role] at [Company]',
  },

  // About me section.
  about: {
    lead: '[A two-sentence introduction: who you are as a developer and what you love working on —]',
    leadAccent: '[the part that makes you, you.]',
    paragraphs: [
      '[How you got into software, and one turning point that shaped the way you work.]',
      '[What you focus on now, and where you want to grow next. Keep each paragraph to two or three sentences.]',
    ],
    interests: ['[Interest]', '[Interest]', '[Interest]'],
  },
};

export type PageId = 'home' | 'projects' | 'system' | 'books';

export const nav: { id: PageId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'system', label: 'System', href: '/system' },
  { id: 'books', label: 'Books', href: '/books' },
];
