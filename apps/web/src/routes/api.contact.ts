import { apiError, json, readJsonBody, withApi } from '@/lib/api.server';
import { clientIdentifier, createRateLimiter } from '@/lib/rate-limit.server';

const CONTACT_EMAIL = 'equalbyte.ai@equalbyte.in';
const CONTACT_BODY_LIMIT_BYTES = 8 * 1024;
const contactRateLimiter = createRateLimiter({ maxRequests: 3, windowSeconds: 15 * 60 });
const CONTACT_TOPICS = ['General question', 'Product demo', 'Support', 'Partnership'] as const;

type ContactBody = {
	name?: unknown;
	email?: unknown;
	company?: unknown;
	topic?: unknown;
	message?: unknown;
	website?: unknown;
};

const cleanText = (value: string): string => value
	.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
	.trim();

const contactAction = withApi(async ({ request }) => {
	if (request.method !== 'POST') {
		return apiError(405, 'Method not allowed');
	}

	if (!(await contactRateLimiter(clientIdentifier(request)))) {
		return apiError(429, 'Too many contact requests. Please try again later.');
	}

	if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
		return apiError(415, 'Expected a JSON request');
	}

	const parsedBody = await readJsonBody<unknown>(request, CONTACT_BODY_LIMIT_BYTES);
	if (!parsedBody || typeof parsedBody !== 'object' || Array.isArray(parsedBody)) {
		return apiError(400, 'Enter your contact details and message.');
	}

	const body = parsedBody as ContactBody;
	const name = typeof body.name === 'string' ? cleanText(body.name) : '';
	const email = typeof body.email === 'string' ? body.email.trim() : '';
	const company = typeof body.company === 'string' ? cleanText(body.company) : '';
	const topic = typeof body.topic === 'string' ? body.topic : '';
	const message = typeof body.message === 'string' ? cleanText(body.message) : '';
	const website = typeof body.website === 'string' ? body.website.trim() : '';

	if (website) {
		return json({ ok: true });
	}

	if (name.length < 2 || name.length > 100) {
		return apiError(400, 'Enter a name between 2 and 100 characters.');
	}

	if (email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/u.test(email)) {
		return apiError(400, 'Enter a valid email address.');
	}

	if (company.length > 120) {
		return apiError(400, 'Company name must be 120 characters or fewer.');
	}

	if (!(CONTACT_TOPICS as readonly string[]).includes(topic)) {
		return apiError(400, 'Choose a valid contact reason.');
	}

	if (message.length < 10 || message.length > 5000) {
		return apiError(400, 'Message must be between 10 and 5,000 characters.');
	}

	const apiUrl = process.env.BUILDER_MAILER_API_URL?.replace(/\/+$/, '');
	const apiKey = process.env.BUILDER_MAILER_API_KEY;
	const senderAddress = process.env.BUILDER_MAILER_SENDER_ADDRESS;

	if (!apiUrl || !apiKey || !senderAddress) {
		throw new Error('Contact mailer is not configured');
	}

	const endpoint = new URL(`${apiUrl}/api/v2/email`);
	if (endpoint.protocol !== 'https:' && endpoint.hostname !== 'localhost' && endpoint.hostname !== '127.0.0.1') {
		throw new Error('Contact mailer must use HTTPS');
	}

	const emailText = [
		'New message from the EqualByte contact form',
		'',
		`Name: ${name}`,
		`Email: ${email}`,
		`Company: ${company || 'Not provided'}`,
		`Reason: ${topic}`,
		'',
		'Message:',
		message,
	].join('\n');

	const response = await fetch(endpoint, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${apiKey}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			subject: `Website contact: ${topic}`,
			content: { plain: emailText, type: 'plain' },
			from: senderAddress,
			fromName: 'EqualByte Contact',
			replyTo: email,
			to: CONTACT_EMAIL,
		}),
		signal: AbortSignal.timeout(10_000),
	});

	if (!response.ok) {
		throw new Error(`Contact mailer returned HTTP ${response.status}`);
	}

	return json({ ok: true, message: 'Your message has been sent. We’ll get back to you soon.' }, { status: 201 });
});

export const loader = withApi(async () => apiError(405, 'Method not allowed'));
export const action = contactAction;
