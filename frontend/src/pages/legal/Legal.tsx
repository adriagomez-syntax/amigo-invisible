import { useTranslation } from "react-i18next"
import { FaArrowLeft, FaEnvelope } from "react-icons/fa"
import { Link } from "react-router"

export default function Legal() {
	const { t } = useTranslation()

	type ParagraphKeys =
		| 'legalNotice.sections.purpose.paragraphs'
		| 'legalNotice.sections.access.paragraphs'
		| 'legalNotice.sections.responsibility.paragraphs'
		| 'legalNotice.sections.intellectualProperty.paragraphs'
		| 'legalNotice.sections.thirdParties.paragraphs'
		| 'legalNotice.sections.privacy.paragraphs'
		| 'legalNotice.sections.law.paragraphs'
		| 'legalNotice.sections.contact.paragraphs'

  	const paragraphs = (key: ParagraphKeys) =>
		t(key, { returnObjects: true }) as string[]
	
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
						{ t("legalNotice.title") }
					</h1>
					<p className="mt-4 text-sm text-text/70 max-w-xl mx-auto leading-relaxed">
						{ t("legalNotice.subtitle") }
					</p>

					<p className="mt-5 text-xs text-text/50">
						{ t("legalNotice.lastUpdated") }
					</p>
				</header>
				<div className="bg-surface border border-border rounded-sm shadow-sm p-6 sm:p-10 space-y-10">
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.provider.title") }
						</h2>
						<p className="text-sm text-text/75 leading-relaxed mb-5">
							{ t("legalNotice.sections.provider.intro") }
						</p>
						<dl className="space-y-3 text-sm">
							<div>
								<dt className="font-semibold text-text">
									{ t("legalNotice.sections.provider.nameLabel") }
								</dt>
								<dd className="text-text/75">
									{ t("legalNotice.sections.provider.name") }
								</dd>
							</div>
							<div>
								<dt className="font-semibold text-text">
									{ t("legalNotice.sections.provider.addressLabel") }
								</dt>
								<dd className="text-text/75">
									{ t("legalNotice.sections.provider.address") }
								</dd>
							</div>
							<div>
								<dt className="font-semibold text-text">
									{ t("legalNotice.sections.provider.emailLabel") }
								</dt>
								<dd>
									<a
										href={`mailto:${t("legalNotice.sections.provider.email")}`}
										className="text-primary hover:text-secondary transition-colors"
									>
										{ t("legalNotice.sections.provider.email") }
									</a>
								</dd>
							</div>
							<div>
								<dt className="font-semibold text-text">
									{ t("legalNotice.sections.provider.phoneLabel") }
								</dt>
								<dd className="text-text/75">
									{ t("legalNotice.sections.provider.phone") }
								</dd>
							</div>
							<div>
								<dt className="font-semibold text-text">
									{ t("legalNotice.sections.provider.countryLabel") }
								</dt>
								<dd className="text-text/75">
									{ t("legalNotice.sections.provider.country") }
								</dd>
							</div>
						</dl>
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.purpose.title") }
						</h2>
						{paragraphs("legalNotice.sections.purpose.paragraphs").map(
							(paragraph, index) => (
								<p
									key={ index }
									className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0"
								>
									{ paragraph }
								</p>
							)
						)}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.access.title") }
						</h2>
						{paragraphs("legalNotice.sections.access.paragraphs").map(
							(paragraph, index) => (
								<p
									key={ index }
									className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0"
								>
									{ paragraph }
								</p>
							)
						)}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.responsibility.title") }
						</h2>
						{paragraphs("legalNotice.sections.responsibility.paragraphs").map(
							(paragraph, index) => (
								<p
									key={ index }
									className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0"
								>
									{ paragraph }
								</p>
							)
						)}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.intellectualProperty.title") }
						</h2>
						{paragraphs("legalNotice.sections.intellectualProperty.paragraphs").map(
							(paragraph, index) => (
								<p
									key={ index }
									className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0"
								>
									{ paragraph }
								</p>
							)
						)}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.thirdParties.title") }
						</h2>
						{paragraphs("legalNotice.sections.thirdParties.paragraphs").map(
							(paragraph, index) => (
								<p
									key={ index }
									className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0"
								>
									{ paragraph }
								</p>
							)
						)}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.privacy.title") }
						</h2>
						{paragraphs("legalNotice.sections.privacy.paragraphs").map(
							(paragraph, index) => (
								<p
									key={ index }
									className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0"
								>
									{ paragraph }
								</p>
							)
						)}
						<Link
							to="/privacy"
							className="inline-flex items-center gap-2 mt-3 text-sm font-semibold text-primary hover:text-secondary transition-colors"
						>
							{ t("legalNotice.sections.privacy.link") }
							<span aria-hidden="true">→</span>
						</Link>
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.law.title") }
						</h2>
						{paragraphs("legalNotice.sections.law.paragraphs").map(
							(paragraph, index) => (
								<p
									key={ index }
									className="text-sm text-text/75 leading-relaxed mb-3 last:mb-0"
								>
									{ paragraph }
								</p>
							)
						)}
					</section>
					<section>
						<h2 className="font-secondary text-2xl sm:text-3xl text-primary font-medium mb-4">
							{ t("legalNotice.sections.contact.title") }
						</h2>
						{paragraphs("legalNotice.sections.contact.paragraphs").map(
							(paragraph, index) => (
								<p
									key={index}
									className="text-sm text-text/75 leading-relaxed mb-3"
								>
									{ paragraph }
								</p>
							)
						)}
						<a
							href={`mailto:${t("legalNotice.sections.contact.email")}`}
							className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary transition-colors"
						>
							<FaEnvelope size={ 13 } />
							{ t("legalNotice.sections.contact.email") }
						</a>
					</section>
				</div>
				<div className="flex justify-center mt-9">
					<Link
						to="/"
						className="inline-flex items-center gap-2 text-sm text-text/65 hover:text-primary transition-all duration-200 hover:-translate-x-1"
					>
						<FaArrowLeft size={ 12 } />
						{ t("common.backToHome") }
					</Link>
				</div>
			</article>
		</main>
	)
}