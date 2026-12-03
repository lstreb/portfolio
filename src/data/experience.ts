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
  type?: string; 
  current?: boolean;
  roles: Role[];
}

export const experience: Company[] = [
  {
    company: 'SAP',
    location: '[São Leopoldo · Hybrid]',
    current: true,
    roles: [
      {
        title: 'Software Developer at Datasphere Catalog',
        start: 'Sep 2025',
        summary: '[Scope in one sentence: the product, the team and what you own now.]',
        contributions: ['[A concrete contribution — real, verifiable results only.]', '[A concrete contribution.]'],
        tech: ['Typescript', 'Node.js', 'UI5', 'SQL'],
      },
      {
        title: 'Software Developer Intern at Datasphere Knowledge Graph | Rotation Program',
        start: 'Dec 2024',
        end: 'Sep 2025',
        summary: '[What changed when you moved into this role, and one concrete contribution.]',
        tech: ['Typescript', 'Node.js', 'UI5', 'Cypress'],
      },
      {
        title: 'Software Developer Intern at Deal Capture | Rotation Program',
        start: 'March 2024',
        end: 'Dec 2024',
        summary: '[What you worked on in this role, and one concrete contribution.]',
        tech: ['ABAP'],
      },
    ],
  },
];
