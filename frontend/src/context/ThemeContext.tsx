import { createContext, useContext } from "react"

type ThemeData = {
	theme?: Theme
	toggleTheme?: () => void
}

export const ThemeContext = createContext<ThemeData | undefined>(undefined)

export function useThemeContext(): ThemeData {
	const context = useContext(ThemeContext)

	if (typeof context === "undefined") {
		throw new Error("useTheme must be used within a ThemeProvider")
	}

	return context
}