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

export async function createGroup(names: string[], signal?: AbortSignal): Promise<CreateGroupResponse> {
	const response = await fetch(`${API_BASE_URL}/invisible/create`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"x-api-key": API_KEY,
		},
		credentials: "include",
		body: JSON.stringify(names),
		signal,
	})

	const result: ApiResponse<CreateGroupResponse> = await response.json()

	if (!response.ok || !result.success) {
		throw new Error(
			"error" in result
				? result.error
				: `Status error (${response.status})`
		)
	}

	return result.data
}

export async function getParticipants(groupId: string, signal?: AbortSignal): Promise<ParticipantChecked[]> {
	const response = await fetch(`${API_BASE_URL}/invisible/group/${encodeURIComponent(groupId)}`,
		{
			method: "GET",
			headers: {
				"Content-Type": "application/json",
				"x-api-key": API_KEY,
			},
			credentials: "include",
			signal,
		}
	)

	const result: ApiResponse<ParticipantChecked[]> = await response.json()

	if (!response.ok || !result.success) {
		throw new Error(
			"error" in result
				? result.error
				: `Status error (${response.status})`
		)
	}

	return result.data
}

export async function deleteDraw(groupId: string, signal?: AbortSignal): Promise<void> {
	const response = await fetch(`${API_BASE_URL}/invisible/group/${encodeURIComponent(groupId)}`,
		{
			method: "DELETE",
			headers: {
				"Content-Type": "application/json",
				"x-api-key": API_KEY,
			},
			credentials: "include",
			signal,
		}
	)

	if (response.status === 404) {
		throw new Error("NOT_FOUND")
	}

	if (!response.ok) {
		throw new Error(`Status error (${response.status})`)
	}
}