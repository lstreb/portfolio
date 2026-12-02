// The color tokens shown on the System page.
// Keep these in sync with src/styles/tokens.css.

export interface ColorToken {
  id: string;
  name: string;
  cssVar: string;
  hex: string;
  role: string;
}

export const colorTokens: ColorToken[] = [
  { id: 'rose', name: 'Cherry Rose', cssVar: '--rose', hex: '#982649', role: 'The lead color: primary buttons, current page in the menu, featured cards, the résumé block, current-company card.' },
  { id: 'ink', name: 'Black', cssVar: '--ink', hex: '#08090A', role: 'Text, 2px outlines, hard shadows, and full dark sections (Toolbox, System header).' },
  { id: 'powder', name: 'Powder Blue', cssVar: '--powder', hex: '#93B5C6', role: 'Whole-section backgrounds (Experience, Components) with black text; project card tone.' },
  { id: 'pink', name: 'Pink', cssVar: '--pink', hex: '#F4CCD7', role: 'A light tint of Rose Wine. Highlights, honours box, hover blocks, mobile menu. Always with black text.' },
  { id: 'teal', name: 'Stormy Teal', cssVar: '--teal', hex: '#096B72', role: 'Inline links, focus rings, the footer band, Reading status.' },
  { id: 'wine', name: 'Rose Wine', cssVar: '--wine', hex: '#BD4F6C', role: 'Warm accent: tags on dark cards, hover underlines, the palette band.' },
  { id: 'roseDeep', name: 'Rose Deep', cssVar: '--rose-deep', hex: '#7A1C3A', role: 'Hover state for Cherry Rose; the “On the nightstand” card on Books.' },
  { id: 'paper', name: 'Paper', cssVar: '--paper', hex: '#F8F5F2', role: 'Warm neutral base that the color blocks sit on.' },
  { id: 'powderTint', name: 'Powder Tint', cssVar: '--powder-tint', hex: '#E8EFF3', role: 'Soft tag background on light cards.' },
  { id: 'roseTint', name: 'Rose Tint', cssVar: '--rose-tint', hex: '#F6E8EC', role: 'Quiet background for the Books library.' },
  { id: 'ink2', name: 'Ink 2', cssVar: '--ink-2', hex: '#3A3F44', role: 'Body copy and descriptions on light backgrounds.' },
];

// Colors offered in the contrast pair checker.
export const pairIds = ['ink', 'paper', 'rose', 'pink', 'wine', 'teal', 'powder', 'roseDeep'];
