import { Response } from "express";

export function sendSuccess<T>(res: Response, data: T, code: number = 200) {
	res.status(code).json({
		success: true,
		data: data
	})
}

export function checkValidUUID(value: unknown): value is string {
	return (
		typeof value === "string" && 
		/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
	)
}