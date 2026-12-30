import type { Route } from './+types/login';
import { seo } from '@/lib/seo';
import { AuthForm, AuthSessionFallback } from '@/components/auth-form';
import { redirectAuthenticatedUser } from '@/lib/guest-only';

export async function clientLoader() {
	return redirectAuthenticatedUser();
}
clientLoader.hydrate = true as const;

export function HydrateFallback() {
	return <AuthSessionFallback />;
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Sign in — EqualByte accessibility testing',
		description: 'Sign in to EqualByte to run WCAG 2.2 accessibility checks, review findings with numbered recommendations and download HTML or JSON reports.',
		image: '/og.png',
		jsonLd: [
			{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'EqualByte' },
			{ '@context': 'https://schema.org', '@type': 'Organization', name: 'EqualByte' },
		],
	});
}

export default function Login() { return <AuthForm mode="login" />; }
