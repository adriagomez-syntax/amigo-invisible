import "i18next"

import es from "../locales/es.json"

declare module "i18next" {
	interface CustomTypeOptions {
		defaultNS: "translation";
		defaultLocale: "es";
		resources: {
			translation: typeof es
		};
		strictKeyChecks: true;
	}
}