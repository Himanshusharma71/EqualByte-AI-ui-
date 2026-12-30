import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { APP_NAV, PUBLIC_NAV } from '@/lib/app-navigation';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/hooks/use-auth';
import type { Route } from './+types/contact';
import { seo } from '@/lib/seo';

type ContactResponse = {
	error?: string;
	message?: string;
};

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Contact EqualByte',
		description: 'Contact the EqualByte team about accessibility scans, product questions, support, or partnerships.',
		image: '/og.png',
	});
}

export default function ContactPage() {
	const { theme, toggleTheme } = useTheme();
	const { isAuthed, isLoading } = useAuth();
	const [menuOpen, setMenuOpen] = useState(false);
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState('');
	const [status, setStatus] = useState('');
	const navigation = isAuthed ? APP_NAV : PUBLIC_NAV;

	async function submitContact(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError('');
		setStatus('');
		setBusy(true);
		const form = e.currentTarget;
		const fields = new FormData(form);

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: fields.get('name'),
					email: fields.get('email'),
					company: fields.get('company'),
					topic: fields.get('topic'),
					message: fields.get('message'),
					website: fields.get('website'),
				}),
			});
			const result = await response.json() as ContactResponse;

			if (!response.ok) {
				throw new Error(result.error || result.message || 'Your message could not be sent. Please try again.');
			}

			setStatus(result.message || 'Your message has been sent. We’ll get back to you soon.');
			form.reset();
		} catch (submitError) {
			setError(submitError instanceof Error ? submitError.message : 'Your message could not be sent. Please try again.');
		} finally {
			setBusy(false);
		}
	}

	return (
		<div className="public-page">
			<header className="public-header">
				<div className="public-header-inner mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">
					<Link to="/app" className="flex items-center gap-2 font-display text-xl font-bold">
						<img src="https://horizons-cdn.hostinger.com/b6b3231e-bf40-4f41-9102-2e516f421a8c/ce641d72e9a07829963939f860389315.png" alt="" className="brand-logo" />
						EqualByte
					</Link>
					<button
						type="button"
						className="mobile-nav-toggle"
						aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
						aria-expanded={menuOpen}
						aria-controls="public-navigation"
						onClick={() => setMenuOpen((open) => !open)}
					>
						{menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
					</button>
					<nav id="public-navigation" aria-label="Main" className={`public-nav${menuOpen ? ' is-open' : ''}`}>
						{isLoading ? <p role="status">Checking your session…</p> : (
							<ul>
								{navigation.map(({ to, label }) => (
									<li key={to}><NavLink end={to === '/app'} className={({ isActive }) => `app-nav-link${isActive ? ' is-active' : ''}`} to={to} onClick={() => setMenuOpen(false)}>{label}</NavLink></li>
								))}
							</ul>
						)}
					</nav>
					<button type="button" className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
						{theme === 'light' ? <Moon aria-hidden="true" size={18} /> : <Sun aria-hidden="true" size={18} />}
					</button>
				</div>
			</header>

			<main id="main" tabIndex={-1} className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
				<section className="contact-intro">
					<p className="about-eyebrow">Contact us</p>
					<h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">Let’s talk accessibility.</h1>
					<p className="mt-4 max-w-2xl text-lg">Tell us what you need help with. Your message will go to the EqualByte team, and you can expect a reply at the email address you provide.</p>
				</section>

				<form className="contact-form mt-8" onSubmit={submitContact} aria-describedby="contact-privacy-note">
					<div className="contact-form-grid">
						<div>
							<label htmlFor="contact-name" className="block font-semibold">Your name (required)</label>
							<input id="contact-name" name="name" autoComplete="name" maxLength={100} minLength={2} required className="field mt-2" />
						</div>
						<div>
							<label htmlFor="contact-email" className="block font-semibold">Email address (required)</label>
							<input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required className="field mt-2" />
						</div>
						<div>
							<label htmlFor="contact-company" className="block font-semibold">Company (optional)</label>
							<input id="contact-company" name="company" autoComplete="organization" maxLength={120} className="field mt-2" />
						</div>
						<div>
							<label htmlFor="contact-topic" className="block font-semibold">What can we help with? (required)</label>
							<select id="contact-topic" name="topic" required defaultValue="General question" className="field mt-2">
								<option>General question</option>
								<option>Product demo</option>
								<option>Support</option>
								<option>Partnership</option>
							</select>
						</div>
						<div className="contact-message-field">
							<label htmlFor="contact-message" className="block font-semibold">Message (required)</label>
							<textarea id="contact-message" name="message" rows={7} minLength={10} maxLength={5000} required className="field mt-2" />
							<p className="mt-1 text-sm">Please include enough detail for us to help. Maximum 5,000 characters.</p>
						</div>
					</div>

					<div className="contact-honeypot" aria-hidden="true">
						<label htmlFor="contact-website">Leave this field empty</label>
						<input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
					</div>

					<p id="contact-privacy-note" className="mt-5 text-sm">We use these details only to respond to your inquiry.</p>
					<p className="mt-3 text-sm" role="alert">{error}</p>
					<p className="mt-3 text-sm font-semibold" role="status">{status}</p>
					<button type="submit" className="btn-primary mt-4" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
				</form>
			</main>

			<footer className="app-footer border-t border-primary/30">
				<div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm">
					<p>© 2026 EqualByte</p>
					<nav aria-label="Footer navigation">
						{!isLoading && <ul className="public-footer-nav">
							{navigation.map(({ to, label }) => (
								<li key={to}><NavLink end={to === '/app'} className={({ isActive }) => `app-nav-link${isActive ? ' is-active' : ''}`} to={to}>{label}</NavLink></li>
							))}
						</ul>}
					</nav>
				</div>
			</footer>
		</div>
	);
}
