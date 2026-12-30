import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route('about', 'routes/about.tsx'),
	route('contact', 'routes/contact.tsx'),
	route('login', 'routes/login.tsx'),
	route('register', 'routes/register.tsx'),
	route('reset-password', 'routes/reset-password.tsx'),
	route('legal', 'routes/legal.tsx'),
	route('app', 'routes/app-layout.tsx', [
		index('routes/dashboard.tsx'),
		route('new', 'routes/new-scan.tsx'),
		route('history', 'routes/history.tsx'),
		route('coverage', 'routes/coverage.tsx'),
		route('settings', 'routes/settings.tsx'),
		route('scans/:id', 'routes/scan-results.tsx'),
		route('scans/:id/issues/:issueId', 'routes/issue-detail.tsx'),
	]),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
	route('llms.txt', 'routes/generated-llms.txt.ts'),
	route('api/health', 'routes/api.health.ts'),
	route('api/contact', 'routes/api.contact.ts'),
	route('api/*', 'routes/api.$.ts'),
] satisfies RouteConfig;
