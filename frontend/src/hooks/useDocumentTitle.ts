import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function useDocumentTitle() {
	const { t, i18n } = useTranslation()

	useEffect(() => {
		document.title = `${t('app.name')} - ${t('app.slogan')}`
	}, [i18n.language, t])
}