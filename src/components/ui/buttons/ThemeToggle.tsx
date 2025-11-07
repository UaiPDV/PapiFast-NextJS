'use client';

import { useTheme } from '@/contexts/ThemeContext';

export function ThemeToggle() {
	const { theme, toggleTheme } = useTheme();

	return (
		<button
			onClick={toggleTheme}
			className="theme-toggle"
			aria-label="Alternar tema"
			style={{
				padding: '0.5rem 1rem',
				borderRadius: '0.5rem',
				border: '1px solid var(--foreground)',
				background: 'transparent',
				color: 'var(--foreground)',
				cursor: 'pointer',
				transition: 'all 0.3s ease',
			}}
		>
			{theme === 'light' ? '🌙 Modo Escuro' : '☀️ Modo Claro'}
		</button>
	);
}
