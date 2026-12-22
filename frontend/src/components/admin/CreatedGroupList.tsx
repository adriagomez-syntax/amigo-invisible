import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaArrowLeft, FaCheck, FaCopy, FaShareAlt } from "react-icons/fa";

interface Props {
	list: CreateGroupResponse | null
	onReset: () => void
}

export default function CreatedGroupList({ list, onReset }: Props) {
	const { t } = useTranslation()
	
	const [copiedItem, setCopiedItem] = useState("");

	function getParticipantUrl(id: string) {
		return `${window.location.origin}/check/${encodeURIComponent(id)}`
	}

	async function copyText(value: string, key: string) {
		try {
			await navigator.clipboard.writeText(value)
			setCopiedItem(key)
		} catch {
			setCopiedItem("")
		}
	}

	async function shareUrl (url: string, name: string) {
		if (!navigator.share) { return }

		try {
			await navigator.share({
				title: t("admin.dashboard.sections.create.shareTitle"),
				text: t("admin.dashboard.sections.create.shareText", { name }),
				url,
			})
		} catch (error) {
			if (error instanceof Error && error.name !== "AbortError") {
				// El usuario puede volver a intentar compartir.
			}
		}
	}

	function copyAllLinks() {
		if (!list) { return }

		const links = list.participants.map(
			({ id, name }) => `${name}: ${getParticipantUrl(id)}`
		).join("\n");

		copyText(links, "all");
	}

	function handleReset() {
		setCopiedItem("")
		onReset()
	}

	const canShare =
		typeof navigator !== "undefined" &&
		typeof navigator.share === "function"

	if (!list) { return }

	return (
		<div className="space-y-8">
			<header className="text-center py-4">
				<div className="w-14 h-14 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 flex items-center justify-center mx-auto mb-4">
					<FaCheck size={ 23 } />
				</div>
				<h2 className="font-secondary text-3xl font-medium text-primary">
					{ t("admin.dashboard.sections.create.success.title") }
				</h2>
				<p className="mt-3 text-sm text-text/60">
					{ t("admin.dashboard.sections.create.success.subtitle") }
				</p>
			</header>
			<section className="border border-border rounded-sm p-5 space-y-3">
				<div>
					<h3 className="text-sm font-semibold text-primary">
						{ t("admin.dashboard.sections.create.success.groupId") }
					</h3>
					<p className="text-xs text-text/50 mt-1">
						{ t("admin.dashboard.sections.create.success.groupIdDescription") }
					</p>
				</div>
				<div className="flex flex-col sm:flex-row sm:items-center gap-3">
					<code className="flex-1 text-xs sm:text-sm text-text break-all">
						{ list.id }
					</code>
					<button
						type="button"
						onClick={() => copyText(list.id, "group")}
						className="inline-flex items-center justify-center gap-2 border border-border rounded-sm px-4 py-2 text-sm text-primary cursor-pointer hover:border-accent-1 transition-colors"
					>
						{copiedItem === "group" ? <FaCheck /> : <FaCopy />}
						{copiedItem === "group"
							? t("admin.dashboard.sections.create.success.copied")
							: t("admin.dashboard.sections.create.success.copyGroupId")}
					</button>
				</div>
			</section>
			<section className="space-y-4">
				<div>
					<h3 className="font-secondary text-2xl font-medium text-primary">
						{ t("admin.dashboard.sections.create.success.participantsTitle") }
					</h3>
					<p className="text-sm text-text/60 mt-2">
						{ t("admin.dashboard.sections.create.success.participantsDescription") }
					</p>
				</div>
				<div className="space-y-2">
					{list.participants.map(({ id, name }) => {
						const url = getParticipantUrl(id);
						const copyKey = `participant-${id}`;

						return (
							<div
								key={ id }
								className="border border-border rounded-sm p-4 flex flex-col sm:flex-row sm:items-center gap-3"
							>
								<div className="flex-1 min-w-0">
									<p className="text-sm font-medium text-primary">
										{ name }
									</p>
									<code className="flex-1 text-xs sm:text-sm text-text break-all">
										{ id }
									</code>
								</div>
								<div className="flex items-center gap-2">
									<button
										type="button"
										onClick={() => copyText(url, copyKey)}
										className="inline-flex items-center gap-2 border border-border rounded-sm px-3 py-2 text-xs text-text cursor-pointer hover:text-primary hover:border-accent-1 transition-colors"
									>
										{copiedItem === copyKey ? <FaCheck /> : <FaCopy />}
										{ t("admin.dashboard.sections.create.success.copyLink") }
									</button>
									{canShare &&
										<button
											type="button"
											onClick={() => shareUrl(url, name)}
											aria-label={t("admin.dashboard.sections.create.success.shareLink")}
											className="flex items-center justify-center border border-border rounded-sm p-2.5 text-text cursor-pointer hover:text-primary hover:border-accent-1 transition-colors"
										>
											<FaShareAlt size={ 13 } />
										</button>
									}
								</div>
							</div>
						)
					})}
				</div>
				<button
					type="button"
					onClick={ copyAllLinks }
					className="w-full flex items-center justify-center gap-2 border border-accent-1/50 text-primary rounded-sm px-5 py-3 text-sm cursor-pointer hover:bg-accent-1/5 transition-colors"
				>
					{copiedItem === "all" ? <FaCheck /> : <FaCopy />}
					{copiedItem === "all"
						? t("admin.dashboard.sections.create.success.copied")
						: t("admin.dashboard.sections.create.success.copyAll")}
				</button>
			</section>
			<div className="border-t border-border pt-6">
				<button
					type="button"
					onClick={ handleReset }
					className="inline-flex items-center gap-2 text-sm text-text/60 cursor-pointer hover:text-primary transition-colors"
				>
					<FaArrowLeft size={ 12 } />
					{ t("admin.dashboard.sections.create.success.newDraw") }
				</button>
			</div>
		</div>
	)
}