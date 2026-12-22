
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaPlus, FaUsers, FaTrashAlt, FaSignOutAlt, FaArrowRight, FaStar } from "react-icons/fa";
import { useAdminContext } from "../../context/AdminContext";
import CreateGroup from "../../components/admin/CreateGroup";
import ParticipantsList from "../../components/admin/ParticipantsList";
import DeleteGroup from "../../components/admin/DeleteGroup";

type DashboardSection = "create" | "participants" | "delete";

export default function AdminDashboard() {
	const { t } = useTranslation()
	const { logoutSession } = useAdminContext()

	const [activeSection, setActiveSection] = useState<DashboardSection>("create")
	const [loggingOut, setLoggingOut] = useState(false)
	const [logoutError, setLogoutError] = useState(false)

	const sections = [
		{
			id: "create" as const,
			title: t("admin.dashboard.sections.create.title"),
			description: t("admin.dashboard.sections.create.description"),
			icon: <FaPlus size={ 17 } />,
		},
		{
			id: "participants" as const,
			title: t("admin.dashboard.sections.participants.title"),
			description: t("admin.dashboard.sections.participants.description"),
			icon: <FaUsers size={ 17 } />,
		},
		{
			id: "delete" as const,
			title: t("admin.dashboard.sections.delete.title"),
			description: t("admin.dashboard.sections.delete.description"),
			icon: <FaTrashAlt size={ 16 } />,
		},
	]

	async function handleLogout () {
		if (loggingOut) { return }

		setLoggingOut(true)
		setLogoutError(false)

		try {
			await logoutSession()
		} catch {
			setLogoutError(true)
		} finally {
			setLoggingOut(false)
		}
	}

	return (
		<main className="flex-1 w-full px-5 py-12 sm:py-16">
			<div className="max-w-5xl mx-auto">
				<header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
					<div>
						<div className="flex justify-center items-center gap-4 mb-5 text-accent-1">
							<span className="w-12 border-t border-accent-1/50" />
							<FaStar size={ 9 } />
							<span className="w-12 border-t border-accent-1/50" />
						</div>
						<h1 className="font-secondary text-4xl sm:text-5xl font-medium text-primary">
							{ t("admin.dashboard.title") }
						</h1>
						<p className="mt-3 text-sm text-text/70 max-w-xl leading-relaxed">
							{ t("admin.dashboard.subtitle") }
						</p>
					</div>
					<button
						type="button"
						onClick={ handleLogout }
						disabled={ loggingOut }
						className="inline-flex items-center justify-center gap-2 self-start sm:self-center border border-border rounded-sm px-4 py-2.5 text-sm text-text/70 cursor-pointer hover:text-primary hover:border-accent-1 transition-colors disabled:opacity-50"
					>
						{loggingOut 
							? <>
								<span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
								{ t("admin.dashboard.loggingOut") }
							</>
							: <>
								<FaSignOutAlt size={ 14 } />
								{ t("admin.dashboard.logout") }
							</>
						}
					</button>
				</header>
				{logoutError && (
					<div
						role="alert"
						className="mb-6 border border-red-500/30 bg-red-500/5 rounded-sm px-4 py-3"
					>
						<p className="text-sm text-secondary">
							{ t("admin.dashboard.logoutError") }
						</p>
					</div>
				)}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
					{sections.map(section => {
						const isActive = activeSection === section.id

						return (
							<button
								key={ section.id }
								type="button"
								onClick={ () => setActiveSection(section.id) }
								aria-pressed={ isActive }
								className={`group text-left border rounded-sm p-5 transition-all ${
									isActive
										? "bg-surface border-accent-1 shadow-sm"
										: "bg-background border-border hover:border-accent-1/50 cursor-pointer"
								}`}
							>
								<div className="flex items-center justify-between mb-5">
									<div className={`w-10 h-10 rounded-full flex items-center justify-center ${
										isActive
											? "bg-accent-1/10 text-accent-1"
											: "bg-surface text-text/60"
									}`}>
										{ section.icon }
									</div>
									<FaArrowRight
										size={ 13 }
										className={`transition-all ${
											isActive
												? "text-accent-1"
												: "text-text/30 group-hover:text-accent-1 group-hover:translate-x-1"
										}`}
									/>
								</div>
								<h2 className="font-secondary text-xl font-medium text-primary mb-2">
									{ section.title }
								</h2>
								<p className="text-xs text-text/60 leading-relaxed">
									{ section.description }
								</p>
							</button>
						)
					})}
				</div>
				<section className="bg-surface border border-border rounded-sm p-6 sm:p-8 min-h-64">
					{activeSection === "create" && <CreateGroup />}
					{activeSection === "participants" && <ParticipantsList />}
					{activeSection === "delete" && <DeleteGroup />}
				</section>
			</div>
		</main>
	)
}
