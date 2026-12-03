// Toolbox on the Home page. Only list what you have used in real work or shipped projects.
// style: 'teal' and 'pink' are solid tiles (items as a list); 'powder' and 'rose' are outlined tiles with tags.

export interface SkillGroup {
  label: string;
  style: 'teal' | 'pink' | 'powder' | 'rose';
  items: string[];
}

export const skills: SkillGroup[] = [
  { label: 'Languages', style: 'teal', items: ['Portuguese', 'English', 'French'] },
  { label: 'Frontend', style: 'powder', items: ['React', 'SAP UI5', 'TypeScript', 'JavaScript'] },
  { label: 'Backend', style: 'rose', items: ['Node.js', 'Java', 'C++'] },
  { label: 'Databases', style: 'powder', items: ['SQL'] },
];
