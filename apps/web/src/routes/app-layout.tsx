import { Outlet } from 'react-router';
import { requireAuth } from '@/lib/require-auth';
import { AppShell } from '@/components/app-shell';

export async function clientLoader() {
	return { user: await requireAuth() };
}
clientLoader.hydrate = true as const;

export function meta() {
	return [{ name: 'robots', content: 'noindex' }];
}

export function HydrateFallback() {
	return <p role="status" className="p-10">Checking your session…</p>;
}

export default function AppLayout() {
	return <AppShell><Outlet /></AppShell>;
}
