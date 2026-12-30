import { ClientResponseError } from 'pocketbase';
import pb from '@/lib/pocketbase-client';

export type AuthUser = typeof pb.authStore.record;

export type AuthSessionSnapshot = {
	user: AuthUser;
	isLoading: boolean;
};

const SERVER_SNAPSHOT: AuthSessionSnapshot = { user: null, isLoading: true };
const listeners = new Set<() => void>();
let authReady = false;
let snapshot = SERVER_SNAPSHOT;
let initialization: Promise<AuthSessionSnapshot> | null = null;
let expirationTimer: ReturnType<typeof setTimeout> | undefined;

const sessionUser = (): AuthUser => pb.authStore.isValid ? pb.authStore.record : null;

const tokenExpiresAt = (token: string): number | undefined => {
	const payload = token.split('.')[1];
	if (!payload) return undefined;

	try {
		const normalized = payload.replaceAll('-', '+').replaceAll('_', '/');
		const decoded = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '='));
		const claims: { exp?: unknown } = JSON.parse(decoded);

		return typeof claims.exp === 'number' ? claims.exp * 1000 : undefined;
	} catch {
		return undefined;
	}
};

const scheduleExpirationCheck = () => {
	if (typeof window === 'undefined') return;

	if (expirationTimer) clearTimeout(expirationTimer);

	const token = pb.authStore.token;
	const expiresAt = token ? tokenExpiresAt(token) : undefined;
	if (!expiresAt) return;

	const checkIn = Math.max(0, Math.min(expiresAt - Date.now() + 50, 2_147_000_000));
	expirationTimer = setTimeout(() => {
		if (!pb.authStore.isValid) {
			pb.authStore.clear();
		} else {
			scheduleExpirationCheck();
		}
	}, checkIn);
};

const publish = () => {
	snapshot = { user: sessionUser(), isLoading: !authReady };
	scheduleExpirationCheck();
	listeners.forEach((listener) => listener());
};

if (typeof window !== 'undefined') {
	pb.authStore.onChange(publish);
}

export const subscribeToAuthSession = (listener: () => void) => {
	listeners.add(listener);

	return () => listeners.delete(listener);
};

export const getAuthSessionSnapshot = () => snapshot;
export const getServerAuthSessionSnapshot = () => SERVER_SNAPSHOT;

const verifyPersistedSession = async () => {
	const store = pb.authStore;

	if (!store.token || !store.isValid || !store.record?.collectionName) {
		if (store.token) store.clear();

		return;
	}

	try {
		await pb.collection(store.record.collectionName).authRefresh({
			requestKey: null,
			signal: AbortSignal.timeout(10_000),
		});
	} catch (error) {
		if (error instanceof ClientResponseError && error.status === 401) {
			store.clear();
		} else if (!store.isValid) {
			store.clear();
		} else {
			console.warn('[auth] Could not verify the saved session; keeping its unexpired local state.', error);
		}
	}
};

/** Waits for the persisted PocketBase session to be checked before route guards decide. */
export const initializeAuthSession = (): Promise<AuthSessionSnapshot> => {
	if (typeof window === 'undefined') return Promise.resolve(SERVER_SNAPSHOT);

	if (authReady) {
		if (pb.authStore.token && !pb.authStore.isValid) pb.authStore.clear();

		return Promise.resolve(snapshot);
	}

	if (!initialization) {
		initialization = (async () => {
			try {
				await verifyPersistedSession();
			} finally {
				authReady = true;
				publish();
			}

			return snapshot;
		})().finally(() => {
				initialization = null;
			});
	}

	return initialization;
};
