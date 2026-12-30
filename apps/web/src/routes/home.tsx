import { redirect } from 'react-router';
import { initializeAuthSession } from '@/lib/auth-session';

export async function clientLoader() {
	const { user } = await initializeAuthSession();

	throw redirect(user ? '/app' : '/login');
}
clientLoader.hydrate = true as const;

export function HydrateFallback() {
	return <p role="status" className="p-10">Checking your session…</p>;
}

export default function HomePage() {
	return null;
}
