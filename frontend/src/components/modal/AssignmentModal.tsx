import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { FaGift, FaSnowflake, FaStar, FaTimes } from "react-icons/fa"
import Loader from "../common/Loader"

interface Props {
	open: boolean
	loading: boolean
	assignment: string | null
	onClose: () => void
}

export default function AssignmentModal({ open, loading, assignment, onClose }: Props) {
	const { t } = useTranslation()

	useEffect(() => {
		if (!open) { return }

		function keyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				onClose()
			}
		}

		document.addEventListener("keydown", keyDown)

		const previousOverflow = document.body.style.overflow
		document.body.style.overflow = "hidden"

		return () => {
			document.removeEventListener("keydown", keyDown)
			document.body.style.overflow = previousOverflow
		}
	}, [open, onClose])

	if (!open) { return null }

	return (
		<div
			className="assignment-modal-overlay"
			role="presentation"
		>
			<div
				className="assignment-modal"
				role="dialog"
				aria-modal="true"
				aria-labelledby="assignment-modal-title"
			>
				<button
					type="button"
					onClick={ onClose }
					className="assignment-modal-close cursor-pointer"
					aria-label={ t("assignment.close") }
				>
					<FaTimes />
				</button>
				<div className="assignment-modal-decoration" aria-hidden="true">
					<FaSnowflake className="snowflake-left" />
					<FaSnowflake className="snowflake-right" />
				</div>
				<div className="assignment-modal-header">
					<div className="assignment-modal-icon text-secondary">
						<FaGift />
					</div>
					<div className="flex items-center justify-center gap-3 text-accent-1">
						<span className="w-8 border-t border-current/50" />
						<FaStar size={ 9 } />
						<span className="w-8 border-t border-current/50" />
					</div>
					<h2
						id="assignment-modal-title"
						className="font-secondary text-3xl sm:text-4xl text-primary font-medium mt-3"
					>
						{loading
							? t("assignment.loadingTitle")
							: t("assignment.successTitle")
						}
					</h2>
				</div>
				<div className="assignment-modal-content">
					{loading
						? <div className="flex flex-col items-center gap-5 py-8">
							<div className="assignment-gift-loading">
								<FaGift />
							</div>
							<Loader />
							<p className="text-text/70 text-sm text-center">
								{ t("assignment.loadingDescription") }
							</p>
						</div>
						: <div className="flex flex-col items-center text-center py-5">
							<p className="text-text/70 text-sm mb-5">
								{ t("assignment.revealDescription") }
							</p>
							<div className="assignment-result">
								<span className="text-xs uppercase tracking-[0.2em] text-secondary font-semibold">
									{ t("assignment.yourPerson") }
								</span>
								<p className="font-secondary text-3xl sm:text-4xl text-primary font-semibold mt-3 wrap-break-word">
									{ assignment }
								</p>
							</div>
							<p className="text-text/60 text-xs mt-6">
								{ t("assignment.secretNote") }
							</p>
						</div>
					}
				</div>
				{!loading &&
					<button
						type="button"
						onClick={onClose}
						className="assignment-modal-back cursor-pointer"
					>
						{ t("assignment.close") }
					</button>
				}
			</div>
		</div>
	)
}