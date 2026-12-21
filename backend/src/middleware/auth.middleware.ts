import type { Request, Response, NextFunction } from "express"
import { NotAllowed } from "../utils/errors"

const API_KEY = process.env.API_KEY
const ADMIN_PASS = process.env.ADMIN_PASS

export function requireApiKey(req: Request, _: Response, next: NextFunction) {
	if (req.headers["x-api-key"] !== API_KEY) throw new NotAllowed("Invalid Api Key!")
	next()
}

export function requireAdmin(req: Request, _: Response, next: NextFunction) {
	if (req.headers["admin-pass"] !== ADMIN_PASS) throw new NotAllowed("Not an Admin!")
	next()
}