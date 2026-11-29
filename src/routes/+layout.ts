// Every page except /contact (which has a form action) is static, so it is rendered
// at build time. This keeps the Vercel deployment free of runtime SSR for those pages.
export const prerender = true;
export const trailingSlash = 'never';
