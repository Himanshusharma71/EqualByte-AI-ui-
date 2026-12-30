import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

function getSavedTheme(): Theme {
	if (typeof window === 'undefined') return 'light';
	const saved = window.localStorage.getItem('equalbyte-theme');
	if (saved === 'light' || saved === 'dark') return saved;
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
	const [theme, setTheme] = useState<Theme>('light');
	const [themeReady, setThemeReady] = useState(false);

	useEffect(() => {
		setTheme(getSavedTheme());
		setThemeReady(true);
	}, []);

	useEffect(() => {
		if (!themeReady) return;
		document.documentElement.classList.toggle('dark', theme === 'dark');
		document.documentElement.style.colorScheme = theme;
		window.localStorage.setItem('equalbyte-theme', theme);
	}, [theme, themeReady]);

	return {
		theme,
		toggleTheme: () => setTheme((current) => current === 'light' ? 'dark' : 'light'),
	};
}
