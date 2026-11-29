import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';

// The form posts here, so this route is rendered on demand instead of prerendered.
export const prerender = false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const get = (k: string) => String(form.get(k) ?? '').trim();

		// Honeypot: real visitors never fill this field.
		if (get('company_website')) return { success: true };

		const values = {
			name: get('name'),
			email: get('email'),
			property: get('property'),
			scope: get('scope'),
			location: get('location'),
			size: get('size'),
			timeline: get('timeline'),
			budget: get('budget'),
			vision: get('vision')
		};

		const errors: Record<string, string> = {};
		if (!values.name) errors.name = 'Please tell us your name.';
		if (!EMAIL.test(values.email)) errors.email = 'Please enter a valid email address.';
		if (values.vision.length < 10) errors.vision = 'A few words about the project, please.';
		if (Object.keys(errors).length) return fail(400, { errors, values });

		// TODO: connect an email or CRM provider here (e.g. Resend, Postmark, HubSpot).
		console.info('[contact] new enquiry', { ...values, vision: values.vision.slice(0, 200) });

		return { success: true };
	}
};
