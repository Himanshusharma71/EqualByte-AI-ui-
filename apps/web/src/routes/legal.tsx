import { Link } from 'react-router';
import { useAuth } from '@/hooks/use-auth';

export function meta() { return [{ title: 'Privacy and legal — EqualByte' }]; }

export default function Legal() {
	const { isLoading, user } = useAuth();

	return (
		<main id="main" tabIndex={-1} className="mx-auto max-w-prose px-4 py-16">
			<h1 className="font-display text-4xl font-bold">Privacy and legal</h1>
			<p className="mt-4">EqualByte stores your email, display name and the scans you create. Scans and reports are visible only to your account. We do not sell personal data.</p>
			<p className="mt-4">Accessibility statement: EqualByte targets WCAG 2.2 Level AA. Automated testing alone cannot confirm conformance; manual testing with keyboard and screen readers is ongoing and not yet complete.</p>
			<Link to="/contact" className="mt-4 inline-block underline">Contact us</Link>
			{isLoading
				? <p role="status" className="mt-6">Checking your session…</p>
				: <Link to={user ? '/app' : '/login'} className="mt-6 inline-block underline">{user ? 'Back to dashboard' : 'Back to sign in'}</Link>}
		</main>
	);
}
