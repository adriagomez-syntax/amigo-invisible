import { useTranslation } from "react-i18next"
import { FaArrowLeft, FaArrowRight, FaEnvelope } from "react-icons/fa"
import { Link } from "react-router"

export default function Terms() {
	const { t } = useTranslation()

	return (
		<main className="flex-1 w-full px-5 py-12 sm:py-16">
			<article className="w-full max-w-3xl mx-auto">
				<header className="text-center mb-12">
					<div className="flex justify-center items-center gap-4 mb-5 text-accent-1">
						<span className="w-12 border-t border-current/50" />
						<span className="text-xs">✦</span>
						<span className="w-12 border-t border-current/50" />
					</div>
					<h1 className="font-secondary text-4xl sm:text-5xl font-medium text-primary">
						{t("terms.title")}
					</h1>
					<p className="mt-4 text-sm text-text/70 max-w-xl mx-auto leading-relaxed">
						{t("terms.subtitle")}
					</p>
					<p className="mt-5 text-xs text-text/50">
						{t("terms.lastUpdated")}
					</p>
				</header>
				<div className="bg-surface border border-border rounded-sm shadow-sm p-6 sm:p-10 space-y-10">
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.general.title") }
						</h2>

						{(t("terms.sections.general.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.service.title") }
						</h2>
						{(t("terms.sections.service.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.eligibility.title") }
						</h2>
						{(t("terms.sections.eligibility.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.freeService.title") }
						</h2>

						{(t("terms.sections.freeService.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.organizer.title") }
						</h2>
						{(t("terms.sections.organizer.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.participants.title") }
						</h2>
						{(t("terms.sections.participants.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.draws.title") }
						</h2>
						{(t("terms.sections.draws.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.availability.title") }
						</h2>
						{(t("terms.sections.availability.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.prohibited.title") }
						</h2>
						{(t("terms.sections.prohibited.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.liability.title") }
						</h2>
						{(t("terms.sections.liability.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.privacy.title") }
						</h2>
						{(t("terms.sections.privacy.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
						<Link
							to="/privacy"
							className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-primary hover:text-secondary transition-colors"
						>
							{ t("terms.sections.privacy.link") }
							<span aria-hidden="true">
								<FaArrowRight size={ 12 } />
							</span>
						</Link>
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.changes.title") }
						</h2>
						{(t("terms.sections.changes.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.law.title") }
						</h2>
						{(t("terms.sections.law.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("terms.sections.contact.title") }
						</h2>
						{(t("terms.sections.contact.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
						<a
							href={`mailto:${t("terms.sections.contact.email")}`}
							className="inline-flex items-center gap-2 mt-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
						>
							<FaEnvelope size={13} />
							{ t("terms.sections.contact.email") }
						</a>
					</section>
				</div>
				<div className="flex justify-center mt-9">
					<Link
						to="/"
						className="inline-flex items-center gap-2 text-sm text-text/65 hover:text-primary transition-all duration-200 hover:-translate-x-1"
					>
						<FaArrowLeft size={12} />
						{t("common.backToHome")}
					</Link>
				</div>
			</article>
		</main>
	)
}