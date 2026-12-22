/**
 * `import.meta.env.BASE_URL` is not guaranteed to end with a slash,
 * so normalize it once and use `base`/`withBase` everywhere.
 */
export const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const withBase = (path: string) => `${base}${path.replace(/^\/+/, '')}`;
