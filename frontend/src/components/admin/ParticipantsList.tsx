import { useState, type SubmitEvent } from "react"
import { useTranslation } from "react-i18next"
import { FaCheckCircle, FaRegCircle } from "react-icons/fa"
import { useGetParticipants } from "../../hooks/useGetParticipants"

export default function ParticipantsList() {
	const { t } = useTranslation()

	const [groupId, setGroupId] = useState("")
	const [submittedGroupId, setSubmittedGroupId] = useState("")

	const { data, loading, error } = useGetParticipants(submittedGroupId)

	function handleSearch(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault()

		const value = groupId.trim()

		if (!value || loading) { return }

		setSubmittedGroupId(value)
	}

	return (
		<section className="w-full space-y-6">
			<div>
				<h2 className="font-display text-2xl text-text">
					{ t("admin.dashboard.sections.participants.title") }
				</h2>
				<p className="mt-2 text-sm text-text/60">
					{ t("admin.dashboard.sections.participants.subtitle") }
				</p>
			</div>
			<form
				onSubmit={handleSearch}
				className="flex flex-col gap-3 sm:flex-row"
			>
				<input
					type="text"
					value={ groupId }
					onChange={ event => setGroupId(event.target.value) }
					placeholder={ t("admin.dashboard.sections.participants.drawIdPlaceholder") }
					aria-label={ t("admin.dashboard.sections.participants.drawIdLabel") }
					disabled={ loading }
					className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text outline-none transition focus:border-accent-1 disabled:opacity-50"
				/>

				<button
					type="submit"
					disabled={ !groupId.trim() || loading }
					className="rounded-xl bg-accent-1 px-6 py-3 text-sm font-medium text-white transition cursor-pointer hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
				>
					{loading
						? t("admin.dashboard.sections.participants.searching")
						: t("admin.dashboard.sections.participants.search")}
				</button>
			</form>
			{error && (
				<p
					role="alert"
					className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-secondary"
				>
					{ t("admin.dashboard.sections.participants.errors.searchFailed") }
				</p>
			)}

			{data && (
				<div className="space-y-4">
					<div className="flex flex-wrap items-center justify-between gap-2">
						<h3 className="font-display text-xl text-text">
							{ t("admin.dashboard.sections.participants.resultsTitle") }
						</h3>

						<span className="text-sm text-text/60">
							{t("admin.dashboard.sections.participants.participantCount",
								{ count: data.length }
							)}
						</span>
					</div>
					{data.length === 0
						? <p className="rounded-xl border border-border bg-surface p-5 text-sm text-text/60">
							{ t("admin.dashboard.sections.participants.empty") }
						</p>
						: <div className="overflow-hidden rounded-xl border border-border">
							{data.map((participant) => (
								<div
									key={ participant.id }
									className="flex flex-col gap-3 border-b border-border bg-surface p-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
								>
									<div className="min-w-0">
										<p className="font-medium text-text">
											{ participant.name }
										</p>
										<p className="mt-1 break-all text-xs text-text/50">
											{ participant.id }
										</p>
									</div>
									<div
										className={`flex shrink-0 items-center gap-2 text-sm ${
											participant.checked
												? "text-accent-1"
												: "text-text/50"
										}`}
									>
										{participant.checked
											? <FaCheckCircle aria-hidden="true" />
											: <FaRegCircle aria-hidden="true" />
										}
										<span>
											{participant.checked
												? t("admin.dashboard.sections.participants.checked")
												: t("admin.dashboard.sections.participants.notChecked")}
										</span>
									</div>
								</div>
							))}
						</div>
					}
				</div>
			)}
		</section>
	);
}