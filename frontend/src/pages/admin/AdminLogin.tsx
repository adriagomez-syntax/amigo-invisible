
import { useState, type SubmitEvent } from "react"
import { useTranslation } from "react-i18next"
import { FaLock, FaEye, FaEyeSlash, FaArrowRight, FaStar } from "react-icons/fa"
import { useAdminContext } from "../../context/AdminContext"

export default function AdminLogin() {
	const { t } = useTranslation()
	const { loginSession } = useAdminContext()

	const [password, setPassword] = useState("")
	const [showPassword, setShowPassword] = useState(false)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState("")

	async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault()

		if (!password.trim() || loading) { return }

		setLoading(true)
		setError("")

		try {
			await loginSession(password)
		} catch (error) {
			setError(
				error instanceof Error && error.message === "Invalid password"
					? t("admin.login.errors.invalidPassword")
					: t("admin.login.errors.generic")
			)
		} finally {
			setLoading(false)
		}
	}

	return (
		<main className="flex-1 w-full flex items-center justify-center px-5 py-12 sm:py-16">
			<section className="w-full max-w-md">
				<header className="text-center mb-9">
					<div className="flex justify-center items-center gap-4 mb-5 text-accent-1">
						<span className="w-12 border-t border-accent-1/50" />
						<FaStar size={ 9 } />
						<span className="w-12 border-t border-accent-1/50" />
					</div>
					<div className="flex justify-center mb-5">
						<div className="w-14 h-14 rounded-full bg-surface border border-border flex items-center justify-center text-accent-1">
							<FaLock size={ 21 } />
						</div>
					</div>
					<h1 className="font-secondary text-4xl sm:text-5xl font-medium text-primary">
						{ t("admin.login.title") }
					</h1>
					<p className="mt-4 text-sm text-text/70 max-w-sm mx-auto leading-relaxed">
						{ t("admin.login.subtitle") }
					</p>
				</header>
				<div className="bg-surface border border-border rounded-sm shadow-sm p-6 sm:p-8">
					<form
						onSubmit={ handleSubmit }
						className="space-y-6"
					>
						<div>
							<label
								htmlFor="admin-password"
								className="block text-sm font-medium text-primary mb-2"
							>
								{ t("admin.login.passwordLabel") }
							</label>
							<div className="relative">
								<input
									id="admin-password"
									type={ showPassword ? "text" : "password" }
									value={ password }
									onChange={(event) => {
										setPassword(event.target.value)
										setError("")
									}}
									placeholder={ t("admin.login.passwordPlaceholder") }
									autoComplete="current-password"
									required
									disabled={ loading }
									className="w-full bg-background border border-border rounded-sm px-4 py-3 pr-12 text-sm text-text placeholder:text-text/40 focus:outline-none focus:border-accent-1 transition-colors disabled:opacity-60"
								/>
								<button
									type="button"
									onClick={ () => setShowPassword((current) => !current) }
									disabled={ loading }
									aria-label={showPassword
										? t("admin.login.hidePassword")
										: t("admin.login.showPassword")
									}
									className="absolute right-0 top-0 h-full px-4 text-text/50 hover:text-primary transition-colors disabled:opacity-50"
								>
									{showPassword ? (
										<FaEyeSlash size={ 16 } />
									) : (
										<FaEye size={ 16 } />
									)}
								</button>
							</div>
						</div>
						{error && (
							<div
								role="alert"
								className="border border-red-500/30 bg-red-500/5 rounded-sm px-4 py-3"
							>
								<p className="text-sm text-secondary">
									{ error }
								</p>
							</div>
						)}
						<button
							type="submit"
							disabled={ loading || !password.trim() }
							className="w-full flex items-center justify-center gap-3 bg-primary text-white rounded-sm px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
						>
							{loading
								? <>
									<span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
									{ t("admin.login.submitting") }
								</>
								: <>
									{ t("admin.login.submit") }
									<FaArrowRight size={ 13 } />
								</>
							}
						</button>
					</form>
				</div>
				<p className="text-center text-xs text-text/50 mt-6">
					{ t("admin.login.securityNote") }
				</p>
			</section>
		</main>
	)
}
