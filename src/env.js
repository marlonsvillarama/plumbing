import { defineEnvVars } from '@sveltejs/kit/env';

// The quote form's email settings (Vercel project settings, or .env locally). All optional at build time:
// with no RESEND_API_KEY the form says it could not send and gives the phone number.
const optional = (/** @type {string | undefined} */ v) => v || undefined;

export const variables = defineEnvVars({
	RESEND_API_KEY: { schema: optional, description: 'Resend API key for sending quote requests' },
	QUOTE_FROM: { schema: optional, description: 'Verified sender, e.g. "QPS website <quotes@qualityplumbingsolutions.co.nz>"' },
	QUOTE_TO: { schema: optional, description: 'Where quote requests go (defaults to the office address)' }
});
