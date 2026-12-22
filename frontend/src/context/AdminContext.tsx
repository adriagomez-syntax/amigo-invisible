import { createContext, useContext } from "react";

interface AdminContextType {
	status: AuthStatus;
	loginSession: (password: string) => Promise<void>;
	logoutSession: () => Promise<void>;
	verifySession: () => Promise<void>;
}

export const AdminContext = createContext<AdminContextType | null>(null);

export function useAdminContext() {
	const context = useContext(AdminContext);

	if (!context) {
		throw new Error("useAdminContext must be used within AdminProvider");
	}

	return context;
}