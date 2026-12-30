import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import pb from '@/lib/pocketbase-client';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';

export function AuthForm({ mode }: { mode: 'login' | 'register' | 'reset' }) {
	const { login, signup } = useAuth();
	const { theme, toggleTheme } = useTheme();
	const navigate = useNavigate();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [status, setStatus] = useState('');
	const [busy, setBusy] = useState(false);
	const title = { login: 'Sign in', register: 'Create account', reset: 'Reset password' }[mode];

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		setError('');
		if (!email.includes('@')) { setError('Enter a valid email address, for example name@example.com.'); return; }
		if (mode !== 'reset' && password.length < (mode === 'register' ? 10 : 1)) { setError(mode === 'register' ? 'Password must be at least 10 characters.' : 'Enter your password.'); return; }
		setBusy(true);
		try {
			if (mode === 'reset') { await pb.collection('users').requestPasswordReset(email); setStatus('If an account exists for that email, a reset link has been sent.'); }
			else { await (mode === 'login' ? login(email, password) : signup(email, password)); navigate('/app'); }
		} catch {
			setError(mode === 'login' ? 'Email or password is incorrect.' : mode === 'register' ? 'Account could not be created. The email may already be registered.' : 'Request failed. Try again.');
		} finally { setBusy(false); }
	}

	return (
		<main id="main" tabIndex={-1} className="auth-stage">
			<div className="auth-topbar">
				<Link to="/app" className="auth-brand font-display text-xl font-extrabold"><img src="https://horizons-cdn.hostinger.com/b6b3231e-bf40-4f41-9102-2e516f421a8c/ce641d72e9a07829963939f860389315.png" alt="" className="brand-logo" />EqualByte</Link>
				<button type="button" className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
					{theme === 'light' ? <Moon aria-hidden="true" size={18} /> : <Sun aria-hidden="true" size={18} />}
				</button>
			</div>
			<p className="auth-eyebrow">Accessibility, with clarity</p>
			<h1 className="auth-title font-bold">{mode === 'login' ? 'Welcome back.' : title}</h1>
			<p className="auth-intro">Understand the barriers. Know what to fix.<br />Build a web that includes everyone.</p>
			<div className="auth-panel">
			<p className="text-sm">Fields marked (required) must be completed.</p>
			<form noValidate onSubmit={onSubmit} className="mt-6 space-y-5">
				<div>
					<label htmlFor="email" className="block font-semibold">Email (required)</label>
					<input id="email" name="email" type="email" autoComplete={mode === 'register' ? 'email' : 'username'} required aria-required="true" className="field mt-2" value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby={error ? 'auth-error' : undefined} />
				</div>
				{mode !== 'reset' && <div>
					<label htmlFor="password" className="block font-semibold">Password (required)</label>
					{mode === 'register' && <p id="pw-hint" className="text-sm">At least 10 characters. Pasting and password managers are supported.</p>}
					<input id="password" name="password" type="password" autoComplete={mode === 'register' ? 'new-password' : 'current-password'} required aria-required="true" className="field mt-2" value={password} onChange={(e) => setPassword(e.target.value)} aria-describedby={[mode === 'register' ? 'pw-hint' : '', error ? 'auth-error' : ''].join(' ').trim() || undefined} />
				</div>}
				<div role="alert">{error && <p id="auth-error" className="font-semibold"><span aria-hidden="true">✕ </span>Error: {error}</p>}</div>
				<p role="status">{status}</p>
				<button type="submit" disabled={busy} className="btn-primary w-full">{busy ? 'Please wait…' : title}</button>
			</form>
			<nav aria-label="Account" className="mt-6 flex flex-col gap-2">
				{mode !== 'login' && <Link className="underline" to="/login">Sign in</Link>}
				{mode !== 'register' && <Link className="underline" to="/register">Create account</Link>}
				{mode !== 'reset' && <Link className="underline" to="/reset-password">Forgot password?</Link>}
				<Link className="underline" to="/legal">Privacy and legal</Link>
				<Link className="underline" to="/about">About EqualByte</Link>
				<Link className="underline" to="/contact">Contact us</Link>
			</nav>
			</div>
			<p className="auth-footer">WCAG 2.2 · Evidence-led findings · Human review matters<br /><img src="https://horizons-cdn.hostinger.com/b6b3231e-bf40-4f41-9102-2e516f421a8c/ce641d72e9a07829963939f860389315.png" alt="EqualByte logo" className="brand-logo-sm mr-1.5 inline-block" />© 2026 EqualByte</p>
		</main>
	);
}

export function AuthSessionFallback() {
	return <p role="status" className="p-10">Checking your session…</p>;
}
