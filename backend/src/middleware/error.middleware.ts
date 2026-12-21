import { NextFunction, Request, Response } from "express";

export function errorHandler(err: Error & {status?: number}, _: Request, res: Response, __: NextFunction) {
	console.error(err.stack)

	return res.status(err.status ?? 500).json({ success: false, error: err.message })
}