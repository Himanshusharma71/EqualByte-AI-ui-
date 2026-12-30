import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '@/hooks/use-auth';
import { useTheme } from '@/hooks/use-theme';
import { APP_NAV } from '@/lib/app-navigation';
import { ChevronDown, LogOut, Menu, Moon, Settings, Sun, UserRound, X } from 'lucide-react';

export function AppShell({ children }: { children: React.ReactNode }) {
	const { isAuthed, isLoading, logout, user } = useAuth();
	const { theme, toggleTheme } = useTheme();
	const navigate = useNavigate();
	const [menuOpen, setMenuOpen] = useState(false);
	const displayName = typeof user?.name === 'string' && user.name.trim() ? user.name : 'EqualByte user';
	const email = typeof user?.email === 'string' ? user.email : '';
	const initials = displayName.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();

	useEffect(() => {
		if (!isLoading && !isAuthed) {
			navigate('/login', { replace: true });
		}
	}, [isAuthed, isLoading, navigate]);

	return (
		<div className="app-shell">
			<header className="app-header">
				<div className="app-header-inner mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
					<NavLink to="/app" className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight">
						<img src="https://horizons-cdn.hostinger.com/b6b3231e-bf40-4f41-9102-2e516f421a8c/ce641d72e9a07829963939f860389315.png" alt="" className="brand-logo" />
						EqualByte
					</NavLink>
					<button
						type="button"
						className="mobile-nav-toggle"
						aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
						aria-expanded={menuOpen}
						aria-controls="app-navigation"
						onClick={() => setMenuOpen((open) => !open)}
					>
						{menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
					</button>
					<nav id="app-navigation" aria-label="Main" className={`app-nav${menuOpen ? ' is-open' : ''}`}>
						<ul>
							{APP_NAV.map(({ to, label, end }) => (
								<li key={to}>
									<NavLink end={end} to={to} className={({ isActive }) => `app-nav-link${isActive ? ' is-active' : ''}`} onClick={() => setMenuOpen(false)}>
										{label}
									</NavLink>
								</li>
							))}
						</ul>
					</nav>
					<button type="button" className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
						{theme === 'light' ? <Moon aria-hidden="true" size={18} /> : <Sun aria-hidden="true" size={18} />}
					</button>
					<details className="user-menu">
						<summary className="user-menu-summary" aria-label={`Open account menu for ${displayName}`}>
							<span className="user-avatar" aria-hidden="true">{initials || <UserRound size={18} />}</span>
							<span className="user-menu-copy">
								<span className="user-menu-name">{displayName}</span>
								<span className="user-menu-email">{email}</span>
							</span>
							<ChevronDown aria-hidden="true" size={16} />
						</summary>
						<div className="user-menu-popover">
							<p className="user-menu-popover-name">{displayName}</p>
							<p className="user-menu-popover-email">{email || 'Email unavailable'}</p>
							<p className="user-menu-status"><span aria-hidden="true">●</span> Signed in</p>
							<NavLink to="/app/settings" className="user-menu-action"><Settings aria-hidden="true" size={16} /> Account settings</NavLink>
						</div>
					</details>
					<button type="button" className="btn-secondary sign-out-button" aria-label="Sign out" onClick={() => { logout(); navigate('/login'); }}><LogOut aria-hidden="true" size={16} /><span>Sign out</span></button>
				</div>
			</header>
			<main id="main" tabIndex={-1} className="app-main mx-auto max-w-6xl px-4 py-10">{children}</main>
			<footer className="app-footer border-t border-primary/30">
				<div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[1.4fr_1fr]">
					<div>
						<p className="flex items-center gap-2 font-display text-lg font-bold"><img src="https://horizons-cdn.hostinger.com/b6b3231e-bf40-4f41-9102-2e516f421a8c/ce641d72e9a07829963939f860389315.png" alt="" className="brand-logo-sm" />EqualByte</p>
						<p className="mt-2 max-w-sm text-sm">Evidence-led accessibility testing for clearer findings and more inclusive products.</p>
					</div>
					<nav aria-label="Footer navigation">
						<p className="font-semibold">Navigate</p>
						<ul className="footer-nav-list mt-2">
							{APP_NAV.map(({ to, label, end }) => (
								<li key={to}><NavLink end={end} className="app-nav-link footer-nav-link" to={to}>{label}</NavLink></li>
							))}
						</ul>
					</nav>
				</div>
				<p className="border-t border-primary/20 py-4 text-center text-sm">© 2026 EqualByte</p>
			</footer>
		</div>
	);
}
