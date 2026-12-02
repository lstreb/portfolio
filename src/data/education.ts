// Education. Newest first. `honours` is optional — leave it out and the card simply ends.

export interface Honour {
  name: string;
  issuer: string;
  year: string;
}

export interface Education {
  degree: string;
  institution: string;
  start: string;
  end: string;
  note?: string;
  honours?: Honour[];
}

export const education: Education[] = [
  {
    degree: '[Degree] in [Field]',
    institution: '[University]',
    start: '[YYYY]',
    end: '[YYYY]',
    note: '[Optional: relevant coursework or thesis.]',
    honours: [
      { name: '[Award or competition]', issuer: '[Issuer]', year: '[YYYY]' },
      { name: '[Award or competition]', issuer: '[Issuer]', year: '[YYYY]' },
    ],
  },
  {
    degree: '[Degree, certificate or bootcamp]',
    institution: '[Institution]',
    start: '[YYYY]',
    end: '[YYYY]',
    note: '[Optional: one line on focus or coursework.]',
  },
];
