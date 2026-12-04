import { redirects } from '#lib/site.js';

// 301s from the old Wix addresses, to keep their search rankings (BRIEF §8)
/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
	const to = redirects[event.url.pathname.replace(/\/$/, '').toLowerCase()];
	if (to) return new Response(null, { status: 301, headers: { location: to } });
	return resolve(event);
}
