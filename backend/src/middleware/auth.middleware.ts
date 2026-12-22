import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { AccessDenied, NotAllowed } from "../utils/errors"

//const API_KEY = process.env.API_KEY
const JWT_SECRET = process.env.JWT_SECRET

/*export function requireApiKey(req: Request, _: Response, next: NextFunction) {
	if (req.headers["x-api-key"] !== API_KEY) throw new NotAllowed("Invalid Api Key!")
	next()
}*/

export function requireAdmin(req: Request, _: Response, next: NextFunction) {
	const token = req.cookies?.adminToken

    if (!token) {
        throw new NotAllowed("Authentication required")
    }

    if (!JWT_SECRET) {
        throw new Error("Authentication configuration missing")
    }

    const decoded = jwt.verify(token, JWT_SECRET);
	if (typeof decoded === "string" || decoded.role !== "admin") {
		throw new AccessDenied()
	}

	next()
}