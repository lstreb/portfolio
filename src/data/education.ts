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
    degree: 'Bachelor Degree in Information Systems',
    institution: 'Unisinos',
    start: '2024',
    end: '2027',
  },
  {
    degree: 'Technical Course in Electronics',
    institution: 'Fundação Escola Técnica Liberato Salzano Vieira da Cunha',
    start: '2020',
    end: '2023',
    honours: [
      { name: 'Third place in Electrical Engineering at MOSTRATEC', issuer: 'MOSTRATEC', year: '2023' },
      { name: 'OBMEP Bronze Medal', issuer: 'IMPA', year: '2022' },
    ],
  },
];
