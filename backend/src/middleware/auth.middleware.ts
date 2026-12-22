import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { AccessDenied, NotAllowed } from "../utils/errors"

const API_KEY = process.env.API_KEY

export function requireApiKey(req: Request, _: Response, next: NextFunction) {
	if (req.headers["x-api-key"] !== API_KEY) throw new NotAllowed("Invalid Api Key!")
	next()
}

export function requireAdmin(req: Request, _: Response, next: NextFunction) {
	const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new NotAllowed("Authentication required")
    }

    const token = authHeader.split(" ")[1];
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        throw new Error("Authentication configuration missing")
    }

    const decoded = jwt.verify(token, jwtSecret);
	if (typeof decoded === "string" || decoded.role !== "admin") {
		throw new AccessDenied()
	}

	next()
}