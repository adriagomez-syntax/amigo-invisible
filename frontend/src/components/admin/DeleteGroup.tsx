import { useState, type SubmitEvent } from "react";
import { useTranslation } from "react-i18next";
import { FaExclamationTriangle, FaTrashAlt } from "react-icons/fa";
import { useDeleteGroup } from "../../hooks/useDeleteGroup";

export default function DeleteGroup() {
	const { t } = useTranslation()

	const [groupId, setGroupId] = useState("")
	const [submittedGroupId, setSubmittedGroupId] = useState("")
	const [confirming, setConfirming] = useState(false)

	const {
		deleted,
		resetDelete,
		loading,
		error,
	} = useDeleteGroup(submittedGroupId)

	function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault()

		const value = groupId.trim()

		if (!value || loading) { return }

		if (!confirming) {
			setConfirming(true)
			return
		}

		if (value !== submittedGroupId) {
			setSubmittedGroupId(value)
			setConfirming(false)
			return
		}
	}

	function handleCancel() {
		setConfirming(false)
		setSubmittedGroupId("")
	}

	function handleReset() {
		setGroupId("");
		setSubmittedGroupId("")
		setConfirming(false)
		resetDelete()
	};

	return (
		<section className="w-full space-y-6">
			<div>
				<h2 className="font-display text-2xl text-text">
					{ t("admin.dashboard.sections.delete.title") }
				</h2>

				<p className="mt-2 text-sm text-text/60">
					{ t("admin.dashboard.sections.delete.subtitle") }
				</p>
			</div>
			<div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
				<div className="flex items-start gap-3">
					<FaExclamationTriangle
						className="mt-0.5 shrink-0 text-secondary"
						aria-hidden="true"
					/>
					<p className="text-sm text-text">
						{ t("admin.dashboard.sections.delete.warning") }
					</p>
				</div>
			</div>
			<form onSubmit={handleSubmit} className="space-y-4">
				<div className="space-y-2">
					<label
						htmlFor="group-id"
						className="text-sm font-medium text-text"
					>
						{ t("admin.dashboard.sections.delete.drawIdLabel") }
					</label>
					<input
						id="group-id"
						type="text"
						value={ groupId }
						onChange={event => {
							setGroupId(event.target.value)
							setConfirming(false)
							setSubmittedGroupId("")
						}}
						placeholder={ t("admin.dashboard.sections.delete.drawIdPlaceholder") }
						disabled={ loading || deleted }
						className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text outline-none transition focus:border-accent-1 disabled:opacity-50"
					/>
				</div>
				{confirming && !deleted && (
					<div className="rounded-xl border border-red-500/20 bg-surface p-4">
						<p className="text-sm text-text">
							{t("admin.dashboard.sections.delete.confirmation",
								{ id: groupId }
							)}
						</p>
					</div>
				)}
				{error && (
					<p
						role="alert"
						className="rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-600"
					>
						{error === "NOT_FOUND"
							? t("admin.dashboard.sections.delete.errors.notFound")
							: t("admin.dashboard.sections.delete.errors.generic")}
					</p>
				)}
				{deleted &&
					<div
						role="status"
						className="rounded-xl border border-accent-1/20 bg-accent-1/5 px-4 py-3 text-sm text-text"
					>
						{ t("admin.dashboard.sections.delete.success") }
					</div>
				}
				{!deleted &&
					<div className="flex flex-wrap gap-3">
						<button
							type="submit"
							disabled={ !groupId.trim() || loading }
							className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-medium text-white cursor-pointer transition not-disabled:hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
						>
							<FaTrashAlt aria-hidden="true" />
							{loading
								? t("admin.dashboard.sections.delete.deleting")
								: confirming
									? t("admin.dashboard.sections.delete.confirmButton")
									: t("admin.dashboard.sections.delete.submit")}
						</button>
						{confirming &&
							<button
								type="button"
								onClick={ handleCancel }
								disabled={ loading }
								className="rounded-xl border border-border px-5 py-3 text-sm font-medium text-text cursor-pointer transition hover:bg-surface disabled:opacity-50"
							>
								{ t("admin.dashboard.sections.delete.cancel") }
							</button>
						}
					</div>
				}
				{deleted &&
					<button
						type="button"
						onClick={ handleReset }
						className="rounded-xl border border-border px-5 py-3 text-sm font-medium text-text cursor-pointer transition hover:bg-surface"
					>
						{ t("admin.dashboard.sections.delete.newDeletion") }
					</button>
				}
			</form>
		</section>
	);
}