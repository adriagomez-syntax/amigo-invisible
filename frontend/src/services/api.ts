const API_BASE_URL = "http://localhost:3000"
const API_KEY = import.meta.env.API_KEY as string

export async function getAssignment(participantId: string, signal?: AbortSignal): Promise<string> {
	const response = await fetch(`${API_BASE_URL}/invisible/${encodeURIComponent(participantId)}`, {
		method: "GET",
		headers: {
			"Content-Type": "application/json",
        	"x-api-key": API_KEY,
		},
		signal
	})

	const result: ApiResponse<string> = await response.json()

	if (!response.ok || !result.success) {
		throw new Error(
			"error" in result
				? result.error
				: `Status error (${response.status})`
		)
	}

	return result.data
}