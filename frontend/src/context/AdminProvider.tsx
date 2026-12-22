import { useCallback, useEffect, useState, type ReactNode } from "react";
import { login, logout, verify } from "../services/admin" 
import { AdminContext } from "./AdminContext";

interface AdminAuthProviderProps {
	children: ReactNode
}

export function AdminAuthProvider({ children }: AdminAuthProviderProps) {
	const [status, setStatus] = useState<AuthStatus>("checking")

	const verifySession = useCallback(async () => {
		try {
			const isValid = await verify()

			setStatus(
				isValid ? "authenticated" : "unauthenticated"
			)
		} catch {
			setStatus("unauthenticated");
		}
	}, [])

	const loginSession = async (password: string) => {
		await login(password)
		await verifySession()
	}

	const logoutSession = async () => {
		await logout()
		setStatus("unauthenticated")
	};

	useEffect(() => {
		async function call() {
			await verifySession();
		}

		call()
	}, [verifySession]);

	return (
		<AdminContext.Provider
			value={{
				status,
				loginSession,
				logoutSession,
				verifySession,
			}}
		>
			{children}
		</AdminContext.Provider>
	);
}