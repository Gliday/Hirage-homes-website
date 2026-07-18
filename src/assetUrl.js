// Prefix public-folder paths with Vite's base URL so they work on GitHub Pages.
// import.meta.env.BASE_URL = '/Hirage-homes-website/' in prod, '/' in dev.
export const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
