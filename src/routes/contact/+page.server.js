import { fail } from '@sveltejs/kit';
import { RESEND_API_KEY, QUOTE_FROM, QUOTE_TO } from '$app/env/private';
import { site, serviceTypes } from '#lib/site.js';

// rendered per request: the form's action runs on the server (Vercel function)
export const prerender = false;

const MAX_PHOTO = 4 * 1024 * 1024; // Vercel takes request bodies up to 4.5 MB
const MIN_FILL_MS = 3000; // faster than this is a bot, not a person

export function load() {
	return { t: Date.now() };
}

/** @param {FormDataEntryValue | null} v */
const str = (v) => (typeof v === 'string' ? v.trim() : '');

export const actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const values = {
			name: str(data.get('name')),
			phone: str(data.get('phone')),
			email: str(data.get('email')),
			address: str(data.get('address')),
			service: str(data.get('service')),
			description: str(data.get('description')),
			contact: str(data.get('contact')) || 'Phone'
		};

		// spam: a field people never see, and a form sent faster than a person could fill it
		const t = Number(str(data.get('t')));
		if (str(data.get('website')) || !t || Date.now() - t < MIN_FILL_MS) {
			return fail(400, { values, errors: {}, spam: true });
		}

		/** @type {Record<string, string>} */
		const errors = {};
		if (!values.name) errors.name = 'Write the name we should ask for.';
		if (!/\d{7,}/.test(values.phone.replace(/[\s()+-]/g, ''))) errors.phone = 'Write a phone number we can call you on, like 021 123 4567.';
		if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Write an email address with an @, like name@gmail.com.';
		if (values.contact === 'Email' && !values.email) errors.email = 'Write an email address, so we can reply by email.';
		if (!values.address) errors.address = 'Write the address or suburb the job is in.';
		if (!serviceTypes.includes(values.service)) errors.service = 'Choose the kind of job.';
		if (values.description.length < 5) errors.description = 'Write a line about the job, like "leaking hot water cylinder".';

		const photo = data.get('photo');
		const file = photo instanceof File && photo.size > 0 ? photo : null;
		if (file && !file.type.startsWith('image/')) errors.photo = 'Attach a photo (JPG, PNG or HEIC), or leave it empty.';
		else if (file && file.size > MAX_PHOTO) errors.photo = 'That photo is over 4 MB. Attach a smaller one, or text it to us instead.';

		if (Object.keys(errors).length) return fail(400, { values, errors });

		if (!RESEND_API_KEY) {
			console.error('quote form: RESEND_API_KEY is not set, so the enquiry was not sent');
			return fail(503, { values, errors: {}, failed: true });
		}

		const text = [
			`New quote request from the website`,
			``,
			`Name: ${values.name}`,
			`Phone: ${values.phone}`,
			`Email: ${values.email || '(none given)'}`,
			`Address or suburb: ${values.address}`,
			`Service: ${values.service}`,
			`Preferred contact: ${values.contact}`,
			``,
			values.description,
			file ? `\nPhoto attached: ${file.name}` : ''
		].join('\n');

		const body = {
			from: QUOTE_FROM || `QPS website <onboarding@resend.dev>`,
			to: [QUOTE_TO || site.email],
			subject: `Quote request: ${values.service}, ${values.address}`,
			text,
			...(values.email ? { reply_to: values.email } : {}),
			...(file
				? { attachments: [{ filename: file.name || 'photo.jpg', content: Buffer.from(await file.arrayBuffer()).toString('base64') }] }
				: {})
		};

		try {
			const res = await fetch('https://api.resend.com/emails', {
				method: 'POST',
				headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
				body: JSON.stringify(body)
			});
			if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
		} catch (e) {
			console.error('quote form: send failed', e);
			return fail(502, { values, errors: {}, failed: true });
		}

		return { sent: true, name: values.name };
	}
};
