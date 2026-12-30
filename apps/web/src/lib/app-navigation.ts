export const APP_NAV = [
	{ to: '/app', label: 'Dashboard', end: true },
	{ to: '/app/new', label: 'New scan', end: false },
	{ to: '/app/history', label: 'History', end: false },
	{ to: '/app/coverage', label: 'Coverage', end: false },
	{ to: '/app/settings', label: 'Settings', end: false },
	{ to: '/about', label: 'About', end: false },
	{ to: '/contact', label: 'Contact us', end: false },
	{ to: '/legal', label: 'Legal', end: false },
] as const;

export const PUBLIC_NAV = [
	{ to: '/about', label: 'About EqualByte' },
	{ to: '/register', label: 'Create account' },
	{ to: '/login', label: 'Sign in' },
	{ to: '/legal', label: 'Privacy and legal' },
	{ to: '/contact', label: 'Contact us' },
] as const;
