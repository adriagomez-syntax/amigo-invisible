import { useState, type SubmitEvent } from "react";
import { Trans, useTranslation } from "react-i18next";
import { FaArrowRight, FaGift, FaLock, FaStar } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router";
import ChristmasDecor from "../components/decorations/ChristmasDecor";
import Snowfall from "../components/decorations/Snowfall";
import useParticipantCheck from "../hooks/useParticipantCheck";
import AssignmentModal from "../components/modal/AssignmentModal";

export default function Main() {
	const { t } = useTranslation()
	const { id } = useParams<{ id: string }>()
	const navigate = useNavigate()
	const [participantId, setParticipantId] = useState(id ?? "")
	const { result, loading, error } = useParticipantCheck(id ?? "")

	function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault()

		const id = participantId.trim()
		if (!id) { return }

		navigate(`/check/${id}`)
	}

	return (
		<main className="relative flex-1 w-full flex flex-col items-center justify-center px-5 py-12 christmas-backdrop">
			<Snowfall />
			<ChristmasDecor />
			<section className="relative z-10 w-full max-w-xl mx-auto">
				<div className="text-center mb-8">
					<div className="flex justify-center items-center gap-4 mb-5 text-accent-1">
						<span className="w-12 border-t border-accent-1/50" />
						<FaStar size={ 9 } />
						<span className="w-12 border-t border-accent-1/50" />
					</div>
					<h1 className="font-secondary text-4xl sm:text-5xl font-medium text-primary leading-tight">
						{ t("main.title") }
					</h1>
					<p className="mt-3 text-text/70 text-sm max-w-sm mx-auto leading-relaxed">
						{ t("main.description") }
					</p>
				</div>
				<div className="bg-surface border border-border shadow-sm p-6 sm:p-9">
					<div className="text-center mb-7">
						<div className="inline-flex items-center justify-center w-12 h-12 text-secondary mb-3">
							<FaGift size={ 27 } />
						</div>
						<h2 className="font-secondary text-3xl font-medium text-primary">
							{t("main.formTitle")}
						</h2>
						<p className="text-text/70 text-xs mt-2">
							{t("main.formDescription")}
						</p>
					</div>
					<div className="gift-wrapper">
						<div className="gift-bow" aria-hidden="true">
							<span className="bow-loop bow-loop-left" />
							<span className="bow-loop bow-loop-right" />
							<span className="bow-knot" />
							<span className="bow-tail bow-tail-left" />
							<span className="bow-tail bow-tail-right" />
						</div>
						<div className="gift-box">
							<div className="gift-ribbon-vertical" aria-hidden="true" />
							<div className="gift-content">
								<form
									onSubmit={ handleSubmit }
									className="flex flex-col gap-4"
								>
									<div className="flex flex-col gap-2">
										<label
											htmlFor="participant-id"
											className="font-semibold text-xs"
										>
											{ t("main.participantIdLabel") }
										</label>
										<input
											id="participant-id"
											type="text"
											value={ participantId }
											onChange={ event => setParticipantId(event.target.value) }
											placeholder={ t("main.participantIdPlaceholder") }
											autoComplete="off"
											required
											className="w-full bg-background border border-border px-4 py-3 rounded-sm text-sm text-text placeholder:text-text/40 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
										/>
										{error && (
											<p className="text-xs text-secondary" role="alert">
												{ error }
											</p>
										)}
									</div>
									<button
										type="submit"
										disabled={ loading || !participantId.trim() }
										className="christmas-button w-full flex items-center justify-center gap-3 bg-button-bg text-button-text border border-button-border cursor-pointer hover:bg-button-hover px-5 py-3 rounded-sm font-semibold text-sm transition-colors duration-200 active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
									>
										{ t("main.submit") }
										<FaArrowRight size={12} />
									</button>
								</form>
							</div>
						</div>
						<div className="mt-5 text-center px-2">
							<p className="text-[11px] text-text/60 leading-relaxed">
								<Trans
									i18nKey="main.termsNotice"
									components={[
										<></>,
										<Link
											to="/terms"
											className="text-primary underline underline-offset-2 hover:text-secondary transition-colors"
										/>,
										<Link
											to="/privacy"
											className="text-primary underline underline-offset-2 hover:text-secondary transition-colors"
										/>,
									]}
								/>
							</p>
						</div>
					</div>
					<div className="flex items-center justify-center gap-2 mt-5 text-text/60">
						<FaLock size={ 10 } />
						<span className="text-[11px]">
							{ t("main.privacyNote") }
						</span>
					</div>
				</div>
				<div className="mt-9 text-center">
					<p className="text-text/70 text-xs mb-2">
						{ t("main.adminPrompt") }
					</p>
					<Link
						to="/admin"
						className="inline-flex items-center gap-2 text-secondary hover:text-primary font-semibold text-sm transition-colors"
					>
						{ t("main.adminLink") }
						<FaArrowRight size={ 11 } />
					</Link>
				</div>
				<div className="flex justify-center items-center gap-4 mt-10 text-accent-1">
					<span className="w-12 border-t border-accent-1/50" />
					<FaStar size={ 9 } />
					<span className="w-12 border-t border-accent-1/50" />
				</div>
			</section>
			<AssignmentModal
				open={ Boolean(id && (loading || result !== null)) }
				loading={ loading }
				assignment={ result }
				onClose={ () => navigate("/") }
			/>
		</main>
	)
}