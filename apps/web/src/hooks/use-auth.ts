import { useEffect, useMemo, useSyncExternalStore } from 'react';
import pb from '@/lib/pocketbase-client';
import {
	getAuthSessionSnapshot,
	getServerAuthSessionSnapshot,
	initializeAuthSession,
	subscribeToAuthSession,
} from '@/lib/auth-session';

/**
 * Session state for the signed-in PocketBase user: user, isAuthed, isLoading,
 * login, signup, logout. No provider to mount — every caller reads the same
 * `pb.authStore`.
 *
 * The JWT is persisted in localStorage, which the server cannot read, so the
 * session is filled in after hydration. Render on `isLoading` (a spinner, a
 * skeleton) instead of the signed-out state, or a signed-in visitor sees a
 * "Sign in" button flash on every page load.
 */
export function useAuth() {
	const { user, isLoading } = useSyncExternalStore(
		subscribeToAuthSession,
		getAuthSessionSnapshot,
		getServerAuthSessionSnapshot,
	);

	useEffect(() => {
		void initializeAuthSession().catch((error: unknown) => {
			console.error('[auth] Session initialization failed.', error);
		});
	}, []);

	return useMemo(
		() => ({
			user,
			isAuthed: Boolean(user),
			isLoading,
			login: (email: string, password: string) =>
				pb.collection('users').authWithPassword(email, password),
			signup: async (
				email: string,
				password: string,
				extraFields: Record<string, unknown> = {},
			) => {
				await pb.collection('users').create({
					email,
					password,
					passwordConfirm: password,
					...extraFields,
				});

				return pb.collection('users').authWithPassword(email, password);
			},
			logout: () => pb.authStore.clear(),
		}),
		[user, isLoading],
	);
}

export default useAuth;
