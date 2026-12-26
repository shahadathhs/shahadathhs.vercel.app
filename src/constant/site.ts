/** The one place the site's own address is written. */
export const SITE_HOST = 'shahadathhs.bd';
export const SITE_URL = `https://${SITE_HOST}`;
export const SITE_NAME = 'Shahadath Hossen Sajib';
/** The same on every platform. */
export const USERNAME = 'shahadathhs';
/** Who this is, for search engines, link previews and the README. */
export const SITE_DESCRIPTION =
  'Full stack engineer in Dhaka, Bangladesh. I take products from idea to production: the design, the app, the API and the server it runs on.';

export const absoluteUrl = (path: string) =>
  path === '/' ? SITE_URL : `${SITE_URL}${path}`;
