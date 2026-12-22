import LanguageSelector from "./LanguageSelector";
import ThemeSelector from "./ThemeSelector";

export default function Preferences() {
	return (
		<div className="flex items-center gap-3">
			<LanguageSelector />
			<ThemeSelector />
		</div>
	)
}