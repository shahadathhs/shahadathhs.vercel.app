/** The one place the site's own address is written. */
export const SITE_HOST = 'shahadathhs.bd';
export const SITE_URL = `https://${SITE_HOST}`;
export const SITE_NAME = 'Shahadath Hossen Sajib';

export const absoluteUrl = (path: string) =>
  path === '/' ? SITE_URL : `${SITE_URL}${path}`;
