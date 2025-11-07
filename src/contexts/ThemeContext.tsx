'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
	theme: Theme;
	toggleTheme: () => void;
	setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'theme-preference';

// Store para gerenciar o tema de forma síncrona
class ThemeStore {
	private listeners = new Set<() => void>();
	private theme: Theme = 'light';

	constructor() {
		if (typeof window !== 'undefined') {
			this.theme = this.getInitialTheme();
			document.documentElement.setAttribute('data-theme', this.theme);
		}
	}

	private getInitialTheme(): Theme {
		// 1. Verifica localStorage
		const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
		if (stored === 'light' || stored === 'dark') return stored;

		// 2. Usa preferência do sistema
		return window.matchMedia('(prefers-color-scheme: dark)').matches
			? 'dark'
			: 'light';
	}

	getTheme = (): Theme => {
		return this.theme;
	};

	setTheme = (newTheme: Theme) => {
		this.theme = newTheme;
		localStorage.setItem(STORAGE_KEY, newTheme);
		document.documentElement.setAttribute('data-theme', newTheme);
		this.listeners.forEach((listener) => listener());
	};

	subscribe = (listener: () => void) => {
		this.listeners.add(listener);
		return () => this.listeners.delete(listener);
	};
}

const themeStore = new ThemeStore();

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const theme = useSyncExternalStore(
		themeStore.subscribe,
		themeStore.getTheme,
		(): Theme => 'light' // SSR snapshot
	);

	const setTheme = (newTheme: Theme) => {
		themeStore.setTheme(newTheme);
	};

	const toggleTheme = () => {
		setTheme(theme === 'light' ? 'dark' : 'light');
	};

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme() {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error('useTheme deve ser usado dentro de ThemeProvider');
	}
	return context;
}
