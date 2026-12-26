/** Sections of the old one-page site and the pages that replaced them. */
const PATHS = new Map([
  ['#about', '/about'],
  ['#skills', '/about'],
  ['#github', '/about'],
  ['#experience', '/experience'],
  ['#projects', '/work'],
  ['#blogs', '/writing'],
  ['#contact', '/contact'],
]);

export const legacyPath = (hash: string): string | null =>
  PATHS.get(hash) ?? null;
