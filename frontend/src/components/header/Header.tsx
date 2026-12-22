import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import Preferences from "./Preferences";

export default function Header() {
	const { t } = useTranslation()
	
	return (
		<header className="w-full border-b border-border bg-background transition-colors duration-300">
			<div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
				<Link
					to="/"
					className="flex flex-col leading-none"
				>
					<span className="font-secondary text-2xl text-primary font-semibold">
						{ t('app.name') }
					</span>
					<span className="text-xs tracking-widest text-secondary mt-1">
						{ t('app.slogan') }
					</span>
				</Link>
				<Preferences />
			</div>
		</header>
	)
}