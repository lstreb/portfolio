// Toolbox on the Home page. Only list what you have used in real work or shipped projects.
// style: 'teal' and 'pink' are solid tiles (items as a list); 'powder' and 'rose' are outlined tiles with tags.

export interface SkillGroup {
  label: string;
  style: 'teal' | 'pink' | 'powder' | 'rose';
  items: string[];
}

export const skills: SkillGroup[] = [
  { label: 'Languages', style: 'teal', items: ['[Language]', '[Language]', '[Language]'] },
  { label: 'Frontend', style: 'powder', items: ['[Framework]', '[Library]', '[Library]'] },
  { label: 'Backend', style: 'rose', items: ['[Framework]', '[Runtime]'] },
  { label: 'Databases', style: 'powder', items: ['[Database]', '[Database]'] },
  { label: 'Tools', style: 'pink', items: ['[Tool]', '[Tool]', '[Tool]'] },
];
