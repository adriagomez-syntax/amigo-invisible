import i18next from 'i18next'
import I18nextBrowserLanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import es from "./locales/es.json"
import ca from "./locales/ca.json"
import en from "./locales/en.json"
import de from "./locales/de.json"

i18next
	.use(I18nextBrowserLanguageDetector)
	.use(initReactI18next).init({
		resources: {
			es: { translation: es },
			ca: { translation: ca },
			en: { translation: en },
			de: { translation: de },
		},
		
		debug: true,
		fallbackLng: 'es',
		supportedLngs: ['es', 'ca', 'en', 'de'],

		detection: {
			order: ['localStorage', 'navigator'],
			caches: ['localStorage']
		},

		interpolation: {
			escapeValue: false
		}
	})