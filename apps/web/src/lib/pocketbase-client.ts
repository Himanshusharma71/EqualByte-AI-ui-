import PocketBase, { type SendOptions } from 'pocketbase';

const POCKETBASE_API_URL = import.meta.env.VITE_POCKETBASE_URL ||
  'http://localhost:8090';

const pocketbaseClient = new PocketBase(POCKETBASE_API_URL);

// PocketBase 0.42+ answers 401 to any request carrying an expired or unknown
// token, public reads included.
if (typeof window !== 'undefined') {
	const { authStore } = pocketbaseClient;

	pocketbaseClient.afterSend = (response: Response, data: unknown, options?: SendOptions) => {
		const requestAuthorization = new Headers(options?.headers).get('authorization');
		if (response.status === 401 && authStore.token && requestAuthorization === authStore.token) {
			authStore.clear();
		}

		return data;
	};
}

export default pocketbaseClient;

export { pocketbaseClient, POCKETBASE_API_URL };
