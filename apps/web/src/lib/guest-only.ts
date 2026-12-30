import { redirect } from 'react-router';
import { initializeAuthSession } from '@/lib/auth-session';

export async function redirectAuthenticatedUser() {
	const { user } = await initializeAuthSession();

	if (user) {
		throw redirect('/app');
	}

	return null;
}
