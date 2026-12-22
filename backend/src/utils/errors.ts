import { Request } from "express"

export class ValidationError extends Error {
	status = 400
	constructor(message: string) {
		super(message)
	}
}

export class NotAllowed extends Error {
	status = 401
	constructor(message: string) {
		super(message)
	}
}

export class AccessDenied extends Error {
	status = 403
	constructor() {
		super("Access denied")
	}
}

export class UrlNotFound extends Error {
	status = 404
	constructor(req: Request) {
		super(`Route ${req.method} ${req.originalUrl} doesn't exist!`)
	}
}