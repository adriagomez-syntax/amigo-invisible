const API_BASE_URL = "http://localhost:3000"
const API_KEY = import.meta.env.API_KEY as string

export async function login(password: string): Promise<void> {
	const response = await fetch(`${API_BASE_URL}/admin/login`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"x-api-key": API_KEY
		},
		credentials: "include",
		body: JSON.stringify({ password }),
	})

	if (!response.ok) {
		throw new Error(
			response.status === 401
				? "Invalid password"
				: "Cannot login in"
		)
	}
}

export async function logout(): Promise<void> {
	const response = await fetch(`${API_BASE_URL}/admin/logout`, {
		method: "POST",
		headers: {
			"x-api-key": API_KEY
		},
		credentials: "include",
	})

	if (!response.ok) {
		throw new Error("Cannot logout")
	}
}

export async function verify(): Promise<boolean> {
	const response = await fetch(`${API_BASE_URL}/admin/verify`, {
		method: "GET",
		headers: {
			"x-api-key": API_KEY
		},
		credentials: "include",
	})

	return response.ok
}