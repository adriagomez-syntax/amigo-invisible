import { useTranslation } from "react-i18next"
import { FaArrowLeft, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router";

export default function Privacy() {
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
						{ t("privacy.title") }
					</h1>
					<p className="mt-4 text-sm text-text/70 max-w-xl mx-auto leading-relaxed">
						{ t("privacy.subtitle") }
					</p>
					<p className="mt-5 text-xs text-text/50">
						{ t("privacy.lastUpdated") }
					</p>
				</header>
				<div className="bg-surface border border-border rounded-sm shadow-sm p-6 sm:p-10 space-y-10">
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{t("privacy.sections.responsible.title")}
						</h2>
						<p className="text-sm text-text/75 leading-relaxed mb-5">
							{ t("privacy.sections.responsible.intro") }
						</p>
						<dl className="space-y-3 text-sm mb-5">
							<div>
								<dt className="font-semibold text-text">
									{ t("privacy.sections.responsible.nameLabel") }
								</dt>
								<dd className="text-text/75">
									{ t("privacy.sections.responsible.name") }
								</dd>
							</div>
							<div>
								<dt className="font-semibold text-text">
									{ t("privacy.sections.responsible.addressLabel") }
								</dt>
								<dd className="text-text/75">
									{ t("privacy.sections.responsible.address") }
								</dd>
							</div>
							<div>
								<dt className="font-semibold text-text">
									{ t("privacy.sections.responsible.emailLabel") }
								</dt>
								<dd>
									<a
										href={`mailto:${t("privacy.sections.responsible.email")}`}
										className="text-primary hover:text-secondary transition-colors"
									>
										{ t("privacy.sections.responsible.email") }
									</a>
								</dd>
							</div>
						</dl>
						<p className="text-sm text-text/75 leading-relaxed mb-5">
							{ t("privacy.sections.responsible.info") }
						</p>
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{t("privacy.sections.dataCollected.title")}
						</h2>
						<p className="text-sm text-text/80 leading-relaxed mb-4">
							{t("privacy.sections.dataCollected.intro")}
						</p>
						<div className="space-y-4">
							{(
								t("privacy.sections.dataCollected.items", {
									returnObjects: true,
								}) as { title: string; description: string }[]
							).map((item, index) => (
								<div key={ index }>
									<h3 className="text-sm font-semibold text-primary mb-1">
										{ item.title }
									</h3>
									<p className="text-sm text-text/80 leading-relaxed">
										{ item.description }
									</p>
								</div>
							))}
						</div>
						<p className="text-sm text-text/80 leading-relaxed mt-4">
							{ t("privacy.sections.dataCollected.closing") }
						</p>
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.purposes.title") }
						</h2>
						{(t("privacy.sections.purposes.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.legalBasis.title") }
						</h2>
						{(t("privacy.sections.legalBasis.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.organizer.title") }
						</h2>
						{(t("privacy.sections.organizer.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.access.title") }
						</h2>
						{(t("privacy.sections.access.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.storage.title") }
						</h2>
						{(t("privacy.sections.storage.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.localStorage.title") }
						</h2>
						{(t("privacy.sections.localStorage.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.thirdParties.title") }
						</h2>
						{(t("privacy.sections.thirdParties.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.transfers.title") }
						</h2>
						{(t("privacy.sections.transfers.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.security.title") }
						</h2>
						{(t("privacy.sections.security.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.rights.title") }
						</h2>
						{(t("privacy.sections.rights.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.minors.title") }
						</h2>
						{(t("privacy.sections.minors.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.changes.title") }
						</h2>
						{(t("privacy.sections.changes.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
					</section>
					<section>
						<h2 className="font-secondary text-2xl text-primary mb-4">
							{ t("privacy.sections.contact.title") }
						</h2>
						{(t("privacy.sections.contact.paragraphs", {
							returnObjects: true,
						}) as string[]).map((paragraph, index) => (
							<p key={ index } className="text-sm text-text/80 leading-relaxed mb-3 last:mb-0">
								{ paragraph }
							</p>
						))}
						<a
							href={`mailto:${t("privacy.sections.contact.email")}`}
							className="inline-flex items-center gap-2 mt-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
						>
							<FaEnvelope size={13} />
							{ t("privacy.sections.contact.email") }
						</a>
					</section>
				</div>
				<div className="flex justify-center mt-9">
					<Link
						to="/"
						className="inline-flex items-center gap-2 text-sm text-text/70 hover:text-primary transition-colors"
					>
						<FaArrowLeft />
						{ t("common.backToHome") }
					</Link>
				</div>
			</article>
		</main>
	)
}