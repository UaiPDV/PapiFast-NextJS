# Como usar o ThemeToggle

## Uso Básico

Adicione o componente `ThemeToggle` em qualquer lugar da sua aplicação:

```tsx
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export default function Header() {
	return (
		<header>
			<nav>
				<h1>Meu Site</h1>
				<ThemeToggle />
			</nav>
		</header>
	);
}
```

## Como funciona

1. **Hook `useTheme`**: Gerencia o estado do tema e fornece funções para
   alterná-lo
2. **Componente `ThemeToggle`**: Botão que alterna entre claro/escuro
3. **CSS com variáveis**: O `globals.css` usa `data-theme` para aplicar as cores

## Alternativas

### Alternar programaticamente:

```tsx
import { useTheme } from '@/hooks/useTheme';

function MeuComponente() {
	const { theme, setSpecificTheme } = useTheme();

	return (
		<button onClick={() => setSpecificTheme('dark')}>
			Forçar tema escuro
		</button>
	);
}
```

### Detectar tema atual:

```tsx
import { useTheme } from '@/hooks/useTheme';

function MeuComponente() {
	const { theme } = useTheme();

	return <div>Tema atual: {theme}</div>;
}
```
