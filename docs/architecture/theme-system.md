# Sistema de Temas

## 📁 Estrutura

```
src/
├── contexts/
│   └── ThemeContext.tsx    # Context API com ThemeStore
├── components/
│   └── ui/
│       └── buttons/
│           └── ThemeToggle.tsx
└── app/
    ├── layout.tsx           # ThemeProvider wrapper
    └── globals.css          # Variáveis CSS
```

## 🎯 Arquitetura

### ThemeStore (Singleton)

-   Gerencia o estado do tema usando padrão Observer
-   Persiste preferência no localStorage
-   Sincroniza com `data-theme` no HTML
-   Zero dependências de React no core

### ThemeProvider

-   Usa `useSyncExternalStore` para evitar hidratação mismatch
-   Fornece context para toda aplicação
-   Clean Code: separação de responsabilidades

## 🚀 Como Usar

### Alternar tema em qualquer componente:

```tsx
import { useTheme } from '@/contexts/ThemeContext';

export function MeuComponente() {
	const { theme, toggleTheme, setTheme } = useTheme();

	return (
		<div>
			<p>Tema atual: {theme}</p>
			<button onClick={toggleTheme}>Alternar</button>
			<button onClick={() => setTheme('dark')}>Modo Escuro</button>
		</div>
	);
}
```

## ✅ Características

-   ✨ Zero erros de hidratação
-   💾 Persiste no localStorage
-   🎨 Suporta preferência do sistema
-   🧹 Clean Code & SOLID
-   🚀 Performance otimizada
-   📦 Type-safe com TypeScript

## 🔧 Prioridade de Tema

1. **localStorage** - Preferência salva do usuário
2. **Sistema** - `prefers-color-scheme` do OS
3. **Default** - `light`
