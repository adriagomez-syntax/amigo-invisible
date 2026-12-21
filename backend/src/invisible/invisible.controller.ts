import type { Request, Response, NextFunction } from "express"
import { sendSuccess } from "../utils/utils"
import { createGroup, deleteGroup, getAssingment, getParticipants } from "./invisible.service"

export async function createGroupHandler(req: Request, res: Response, next: NextFunction) {
	try {
		sendSuccess(res, await createGroup(req.body), 201)
	} catch(err) {
		next(err)
	}
}

export async function getParticipantsHandler(req: Request, res: Response, next: NextFunction) {
	try {
		const { id } = req.params
		sendSuccess(res, await getParticipants(id))
	} catch(err) {
		next(err)
	}
}

export async function getAssingmentHandler(req: Request, res: Response, next: NextFunction) {
	try {
		const { id } = req.params
		sendSuccess(res, await getAssingment(id))
	} catch(err) {
		next(err)
	}
}

export async function deleteGroupHandler(req: Request, res: Response, next: NextFunction) {
	try {
		const { id } = req.params
		await deleteGroup(id)
		sendSuccess(res, null, 204)
	} catch(err) {
		next(err)
	}
}