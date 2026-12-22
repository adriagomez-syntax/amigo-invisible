import { useTranslation } from "react-i18next";
import { useAdminContext } from "../../context/AdminContext";
import AdminLogin from "./AdminLogin";
import AdminDashboard from "./AdminDashboard";

export default function Admin() {
	const { t } = useTranslation()
	const { status } = useAdminContext()

	if (status === "checking") {
		return (
			<main className="flex-1 w-full flex items-center justify-center px-5 py-16">
				<div className="flex flex-col items-center gap-4">
					<div className="w-8 h-8 border-2 border-accent-1/30 border-t-accent-1 rounded-full animate-spin" />
					<p className="text-sm text-text/60">
						{ t("admin.checking") }
					</p>
				</div>
			</main>
		)
	}

	if (status === "unauthenticated") {
		return <AdminLogin />
	}

	return <AdminDashboard />
}