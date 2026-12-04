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
    location: 'São Leopoldo · Hybrid',
    current: true,
    roles: [
      {
        title: 'Software Developer at Datasphere Catalog',
        start: 'Sep 2025',
        summary: 'Full-stack developer on SAP Datasphere Catalog, working across the UI5 frontend, Node.js backend and SQL database layer.',
        contributions: ['Delivered end-to-end user stories, from database procedures and API integration through to UI development.', 
          'Took features through the full lifecycle (requirements, implementation, testing, debugging and delivery), and fixed bugs across the stack.',
          "Built an automation that pulls Jira ticket descriptions into the team's Git board, keeping both in sync and saving time on manual updates."
        ],
        tech: ['Typescript', 'Node.js', 'UI5', 'SQL'],
      },
      {
        title: 'Software Developer Intern at Datasphere Knowledge Graph | Rotation Program',
        start: 'Dec 2024',
        end: 'Sep 2025',
        summary: 'Moved from ABAP backend work to frontend development with SAP UI5 and Galilei, building features on triple-based (subject–predicate–object) data models for managing ontologies. Refactored the Cypress test suites to the Page Object Model and fixed flaky tests, which made the pipeline more stable and the tests easier to maintain.',
        tech: ['Typescript', 'Node.js', 'UI5', 'Cypress'],
      },
      {
        title: 'Software Developer Intern at Deal Capture | Rotation Program',
        start: 'March 2024',
        end: 'Dec 2024',
        summary: "Built and maintained ABAP solutions for commodity trading, so clients could create and manage oil and gas contracts. Extended standard SAP functionality with BAdI enhancements, and added unit tests and refactored code for better performance and reliability. Received the Germany Experience Award (one of 11 out of 60 in the rotation batch), which included two weeks at SAP's headquarters in Walldorf.",
        tech: ['ABAP', 'ABAP Unit'],
      },
    ],
  },
];
