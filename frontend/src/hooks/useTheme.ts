import { useCallback, useEffect } from "react"
import useLocalStorage from "./useLocalStorage"

export default function useTheme() {
	const [theme, setTheme] = useLocalStorage<Theme>("theme", () => {
		return window.matchMedia("(prefers-color-scheme: dark)").matches
			? "dark"
			: "light"
	})

	useEffect(() => {
		document.documentElement.setAttribute("data-theme", theme as string)
	}, [theme])

	const toggleTheme = useCallback(() => {
		setTheme((prev: Theme) => prev === "light" ? "dark" : "light")
	}, [setTheme])

	return { theme, toggleTheme }
}