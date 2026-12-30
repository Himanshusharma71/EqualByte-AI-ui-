import { useState } from 'react';
import pb from '@/lib/pocketbase-client';
import { useAuth } from '@/hooks/use-auth';

export function meta() { return [{ title: 'Account settings — EqualByte' }]; }

export default function Settings() {
	const { user } = useAuth();
	const [name, setName] = useState<string | null>(null);
	const [msg, setMsg] = useState('');
	const value = name ?? (user?.name as string) ?? '';
	async function save(e: React.FormEvent) {
		e.preventDefault();
		if (!user) return;
		try { await pb.collection('users').update(user.id, { name: value }); setMsg('Saved.'); } catch { setMsg('Error: could not save. Try again.'); }
	}
	async function reset() {
		if (!user) return;
		await pb.collection('users').requestPasswordReset(user.email as string).catch(() => {});
		setMsg('A password reset email has been sent.');
	}
	return (
		<>
			<h1 className="font-display text-4xl font-bold">Account settings</h1>
			<p className="mt-3">Signed in as {user?.email as string}</p>
			<form onSubmit={save} className="mt-6 max-w-md">
				<label htmlFor="name" className="block font-semibold">Display name</label>
				<input id="name" autoComplete="name" className="field mt-2" value={value} onChange={(e) => setName(e.target.value)} />
				<button className="btn-primary mt-4">Save changes</button>
			</form>
			<button type="button" className="btn-secondary mt-8" onClick={reset}>Send password reset email</button>
			<p role="status" className="mt-4 font-semibold">{msg}</p>
		</>
	);
}
