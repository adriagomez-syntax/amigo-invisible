interface ApiSuccess<T> {
	success: true
	data: T
}

interface ApiError {
	success: false,
	error: string
}

type ApiResponse<T> = ApiSuccess<T> | ApiError

type AuthStatus =
	| "checking"
	| "authenticated"
	| "unauthenticated";

interface Participant {
	id: string
	name: string
}

interface ParticipantChecked extends Participant {
	checked: boolean
}
interface CreateGroupResponse {
	id: string
	participants: Participant[]
}