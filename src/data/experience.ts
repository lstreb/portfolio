// Experience & work. One entry per company, newest first.
// A company can have one or many roles; list roles newest first.
// Set `current: true` on the company you work at now (it gets the rose card).

export interface Role {
  title: string;
  start: string; // e.g. 'Mar 2024'
  end?: string; // leave out for "present"
  summary: string;
  contributions?: string[];
  tech?: string[];
}

export interface Company {
  company: string;
  url?: string;
  location: string;
  type?: string; // e.g. 'Freelance', 'Part-time'
  current?: boolean;
  roles: Role[];
}

export const experience: Company[] = [
  {
    company: '[Company]',
    url: 'https://company.example',
    location: '[City · Remote]',
    current: true,
    roles: [
      {
        title: '[Current role]',
        start: '[Mmm YYYY]',
        summary: '[Scope in one sentence: the product, the team and what you own now.]',
        contributions: ['[A concrete contribution — real, verifiable results only.]', '[A concrete contribution.]'],
        tech: ['[Tech]', '[Tech]', '[Tech]'],
      },
      {
        title: '[Middle role at this company]',
        start: '[Mmm YYYY]',
        end: '[Mmm YYYY]',
        summary: '[What changed when you moved into this role, and one concrete contribution.]',
        tech: ['[Tech]', '[Tech]'],
      },
      {
        title: '[First role at this company]',
        start: '[Mmm YYYY]',
        end: '[Mmm YYYY]',
        summary: '[What you worked on in this role, and one concrete contribution.]',
        tech: ['[Tech]', '[Tech]'],
      },
    ],
  },
  {
    company: '[Company]',
    url: 'https://company.example',
    location: '[City]',
    roles: [
      {
        title: '[Later role — e.g. promoted title]',
        start: '[Mmm YYYY]',
        end: '[Mmm YYYY]',
        summary: '[What changed in scope, and one concrete contribution in this role.]',
        tech: ['[Tech]', '[Tech]'],
      },
      {
        title: '[Earlier role — e.g. starting title]',
        start: '[Mmm YYYY]',
        end: '[Mmm YYYY]',
        summary: '[What you worked on when you joined, and one concrete contribution.]',
        tech: ['[Tech]'],
      },
    ],
  },
  {
    company: '[Company]',
    url: 'https://company.example',
    location: '[City · Remote]',
    type: 'Freelance',
    roles: [
      {
        title: '[Role]',
        start: '[Mmm YYYY]',
        end: '[Mmm YYYY]',
        summary: '[Scope in one sentence.]',
        tech: ['[Tech]', '[Tech]'],
      },
    ],
  },
];
