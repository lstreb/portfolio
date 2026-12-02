// WCAG contrast helpers, used by the System page.

export function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function grade(ratio: number, large = false): 'AAA' | 'AA' | 'Fail' {
  if (ratio >= (large ? 4.5 : 7)) return 'AAA';
  if (ratio >= (large ? 3 : 4.5)) return 'AA';
  return 'Fail';
}

/** Black or white, whichever reads better on the given background. */
export function readableText(bg: string): string {
  return contrastRatio(bg, '#08090A') >= contrastRatio(bg, '#FFFFFF') ? '#08090A' : '#FFFFFF';
}
