import { useState } from 'react'
import { RiMoonLine, RiSunLine } from 'react-icons/ri'
import { Button } from './ui/button'

export function ThemeToggle() {
	// index.html sets the initial class before first paint, so the DOM is the source of truth.
	const [isDark, setIsDark] = useState(() =>
		document.documentElement.classList.contains('dark')
	)

	const toggleTheme = () => {
		const next = !isDark
		document.documentElement.classList.toggle('dark', next)
		localStorage.setItem('theme', next ? 'dark' : 'light')
		setIsDark(next)
	}

	return (
		<Button
			variant="ghost"
			size="icon"
			onClick={toggleTheme}
			aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
			title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
		>
			{isDark ? (
				<RiSunLine className="h-5 w-5" aria-hidden="true" />
			) : (
				<RiMoonLine className="h-5 w-5" aria-hidden="true" />
			)}
		</Button>
	)
}
