import { useTranslation } from "react-i18next"
import languages from "../../assets/language.json" with { type: "json" }
import type { ChangeEvent } from "react"
import { FaGlobe } from "react-icons/fa"

export default function LanguageSelector() {
	const { t, i18n } = useTranslation()

	const currentLanguage = (
		i18n.resolvedLanguage ??
		i18n.language ??
		i18n.options.fallbackLng ??
		"es"
	).split('-')[0]

	function setLanguage(event: ChangeEvent<HTMLSelectElement>) {
		void i18n.changeLanguage(event.target.value)
	}

	return (
		<label className="flex items-center gap-2">
			<FaGlobe className="text-primary" />
			<select
				value={ currentLanguage }
				onChange={ setLanguage }
				aria-label={ t("header.changeLanguage") }
				className="bg-transparent text-text text-xs outline-none cursor-pointer"
			>
				{languages.map(lang => (
					<option 
						key={ lang.code }
						value={ lang.code }
						title={ lang.name }
					>
						{ lang.code.toUpperCase() }
					</option>
				))}
			</select>
		</label>
	)
}