import type { Request, Response, NextFunction } from "express"
import { loginAdmin } from "./admin.service";
import { sendSuccess } from "../utils/utils";

export async function loginAdminHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const { password } = req.body
        sendSuccess(res, await loginAdmin(password))
    } catch(err) {
		next(err)
	}
}