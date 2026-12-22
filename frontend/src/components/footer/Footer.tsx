import { useTranslation } from "react-i18next"
import { Link } from "react-router"
import { footerLinks } from "../../assets/footerLinks"

export default function Footer() {
	
	const { t } = useTranslation()
	
	return (
		<footer className="min-h-10 w-full shrink-0 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-between items-center px-4 py-3 bg-background-mid shadow-2xs border-t border-border text-xs">
			<p
				className="min-w-0 max-w-full truncate text-center sm:text-left text-text/70"
				title={ t("footer.copyright") }
			>
				{ t("footer.copyright", { year: new Date().getFullYear() }) }
			</p>
			<nav className="min-w-0 flex flex-wrap gap-x-3 gap-y-1 justify-center sm:justify-end">
				{footerLinks.map(link => (
					<Link
						key={ link.name }
						to={ link.link }
						className="hover:underline hover:text-primary whitespace-nowrap transition-colors"
						title={ t(`footer.${link.text_key}`) }
					>
						{ t(`footer.${link.text_key}`) }
					</Link>
				))}
			</nav>
		</footer>
	)
}