import { useTranslation } from "react-i18next"
import { useThemeContext } from "../../context/ThemeContext"
import { FaMoon, FaSun } from "react-icons/fa"

export default function ThemeSelector() {
	const { t } = useTranslation()
	const { theme, toggleTheme } = useThemeContext()
	
	return (
		<button
			type="button"
			onClick={ toggleTheme }
			aria-label={ t("header.changeTheme") }
			title={ t("header.changeTheme") }
			className="p-2 rounded-full hover:bg-muted transition-colors"
		>
			{theme === "dark" ? (
				<FaSun className="text-accent-1" />
			) : (
				<FaMoon className="text-primary" />
			)}
		</button>
	)
}