// Every page is static HTML; the kit's own scripts (static/assets) run the page, so Svelte ships no client JS.
// /contact overrides prerender for its form action.
export const prerender = true;
export const csr = false;
