
import { useState, type SubmitEvent } from "react"
import { useTranslation } from "react-i18next"
import { FaPlus, FaTrashAlt } from "react-icons/fa"
import { useCreateGroup } from "../../hooks/useCreateGroup"
import CreatedGroupList from "./CreatedGroupList"

export default function CreateGroup() {
	const { t } = useTranslation()

	const [participants, setParticipants] = useState<string[]>([])
	const [submittedParticipants, setSubmittedParticipants] = useState<string[]>([])
	const { data, resetData, loading, error } = useCreateGroup(submittedParticipants)
	
	const [newName, setNewName] = useState("")
	const [inputError, setInputError] = useState("")

	function addParticipant (event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault()

		const name = newName.trim()

		if (!name) {
			setInputError(t("admin.dashboard.sections.create.errors.emptyName"))
			return
		}

		if (participants.includes(name)) {
			setInputError(t("admin.dashboard.sections.create.errors.duplicateName"))
			return
		}

		setParticipants((current) => [...current, name])
		setNewName("")
		setInputError("")
	}

	function removeParticipant (name: string) {
		setParticipants((current) =>
			current.filter((participant) => participant !== name)
		)
	}

	const handleCreate = () => {
		if (participants.length < 2 || loading) { return }
		
		setSubmittedParticipants([...participants])
	}

	function onReset() {
		setSubmittedParticipants([])
		setParticipants([])
		setNewName("")
		setInputError("")
		resetData()
	}

	if (data) {
		return <CreatedGroupList list={ data } onReset={ onReset } />
	}

	return (
		<div className="space-y-7">
			<header>
				<h2 className="font-secondary text-2xl sm:text-3xl font-medium text-primary">
					{ t("admin.dashboard.sections.create.title") }
				</h2>
				<p className="mt-3 text-sm text-text/60 leading-relaxed">
					{ t("admin.dashboard.sections.create.subtitle") }
				</p>
			</header>
			<form
				onSubmit={ addParticipant }
				className="space-y-3"
			>
				<label
					htmlFor="participant-name"
					className="block text-sm font-medium text-primary"
				>
					{ t("admin.dashboard.sections.create.nameLabel") }
				</label>
				<div className="flex flex-col sm:flex-row gap-2">
					<input
						id="participant-name"
						type="text"
						value={ newName }
						onChange={event => {
							setNewName(event.target.value);
							setInputError("");
						}}
						placeholder={ t("admin.dashboard.sections.create.namePlaceholder") }
						disabled={ loading }
						className="flex-1 min-w-0 bg-background border border-border rounded-sm px-4 py-3 text-sm text-text placeholder:text-text/40 focus:outline-none focus:border-accent-1 transition-colors disabled:opacity-60"
					/>
					<button
						type="submit"
						disabled={ !newName.trim() || loading }
						className="inline-flex items-center justify-center gap-2 bg-primary text-white rounded-sm px-5 py-3 text-sm font-medium cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
					>
						<FaPlus size={ 12 } />
						{ t("admin.dashboard.sections.create.addParticipant") }
					</button>
				</div>
				{inputError && (
					<p role="alert" className="text-sm text-secondary">
						{ inputError }
					</p>
				)}
			</form>
			<section className="border-t border-border pt-6">
				<div className="flex items-center justify-between gap-3 mb-4">
					<h3 className="text-sm font-semibold text-primary">
						{ t("admin.dashboard.sections.create.participantsTitle") }
					</h3>
					<span className="text-xs text-text/50 tabular-nums">
						{t("admin.dashboard.sections.create.participantCount",
							{ count: participants.length }
						)}
					</span>
				</div>
				{participants.length === 0
					? <div className="border border-dashed border-border rounded-sm px-5 py-9 text-center">
						<p className="text-sm text-text/50">
							{ t("admin.dashboard.sections.create.emptyParticipants") }
						</p>
					</div>
					: <div className="space-y-2">
						{participants.map((participant, index) => (
							<div
								key={ participant }
								className="flex items-center gap-3 border border-border rounded-sm px-4 py-3"
							>
								<span className="text-xs text-text/40 w-5">
									{ index + 1 }.
								</span>
								<span className="flex-1 text-sm text-primary">
									{ participant }
								</span>
								<button
									type="button"
									onClick={ () => removeParticipant(participant) }
									disabled={ loading }
									aria-label={t("admin.dashboard.sections.create.removeParticipant",
										{ name: participant }
									)}
									className="p-2 text-text/40 cursor-pointer hover:text-secondary transition-colors disabled:opacity-40"
								>
									<FaTrashAlt size={ 13 } />
								</button>
							</div>
						))}
					</div>
				}
			</section>
			{error && (
				<div
					role="alert"
					className="border border-red-500/30 bg-red-500/5 rounded-sm px-4 py-3"
				>
					<p className="text-sm text-secondary">
						{t("admin.dashboard.sections.create.errors.createFailed")}
					</p>
				</div>
			)}
			<div className="border-t border-border pt-6">
				<button
					type="button"
					onClick={ handleCreate }
					disabled={ participants.length < 2 || loading }
					className="w-full flex items-center justify-center gap-3 bg-primary text-white rounded-sm px-5 py-3.5 text-sm font-medium cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
				>
					{loading
						? <>
							<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
							{ t("admin.dashboard.sections.create.creating") }
						</>
						: t("admin.dashboard.sections.create.submit")
					}
				</button>
				{participants.length < 2 &&
					<p className="text-center text-xs text-text/50 mt-3">
						{ t("admin.dashboard.sections.create.minimumParticipants") }
					</p>
				}
			</div>
		</div>
	);
}
