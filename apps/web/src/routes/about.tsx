import { Link, NavLink } from 'react-router';
import { useState } from 'react';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/hooks/use-auth';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { APP_NAV, PUBLIC_NAV } from '@/lib/app-navigation';
import type { Route } from './+types/about';
import { seo } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'About EqualByte',
		description: 'Learn how EqualByte helps teams find, understand, prioritize, and fix WCAG accessibility barriers.',
		image: '/og.png',
	});
}

export default function AboutPage() {
	const { theme, toggleTheme } = useTheme();
	const { isAuthed, isLoading } = useAuth();
	const [menuOpen, setMenuOpen] = useState(false);
	const navigation = isAuthed ? APP_NAV : PUBLIC_NAV;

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
			<main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 md:py-16">
				<section className="about-hero">
					<p className="about-eyebrow">About EqualByte</p>
					<h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">Make accessibility decisions with clearer evidence.</h1>
					<p className="mt-5 max-w-3xl text-lg">EqualByte brings automated WCAG 2.2 checks into a focused workflow, helping teams identify barriers, understand their impact, and track fixes from discovery to verification.</p>
				</section>

				<section className="mt-12" aria-labelledby="how-it-works">
					<h2 id="how-it-works" className="font-display text-3xl font-bold">How EqualByte works</h2>
					<div className="about-grid mt-6">
						<article className="about-card"><span className="about-step">1</span><h3>Start a scan</h3><p>Enter the page or site you want to assess and choose the scope for your review.</p></article>
						<article className="about-card"><span className="about-step">2</span><h3>Review findings</h3><p>See numbered issues grouped by impact, affected element, rule, and recommended correction.</p></article>
						<article className="about-card"><span className="about-step">3</span><h3>Fix and verify</h3><p>Share findings with your team, update the implementation, and run another scan to confirm progress.</p></article>
					</div>
				</section>

				<section className="mt-12" aria-labelledby="benefits">
					<h2 id="benefits" className="font-display text-3xl font-bold">What you gain</h2>
					<div className="about-grid mt-6">
						<article className="about-card"><h3>Faster triage</h3><p>Surface common accessibility barriers early without searching through disconnected reports.</p></article>
						<article className="about-card"><h3>Actionable context</h3><p>Understand what failed, why it matters, and how to approach the fix.</p></article>
						<article className="about-card"><h3>Progress you can track</h3><p>Use scan history and coverage views to document trends and remaining risk.</p></article>
					</div>
				</section>

				<aside className="about-note mt-12" aria-label="Accessibility testing limitation">
					<h2 className="font-display text-2xl font-bold">Automated testing is one part of accessibility</h2>
					<p className="mt-3">EqualByte helps teams find many detectable issues, but it cannot prove complete conformance. Keyboard, screen reader, cognitive, visual, and real-person testing remain essential.</p>
				</aside>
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
