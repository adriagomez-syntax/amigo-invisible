interface ApiSuccess<T> {
	success: true
	data: T
}

interface ApiError {
	success: false,
	error: string
}

type ApiResponse<T> = ApiSuccess<T> | ApiError