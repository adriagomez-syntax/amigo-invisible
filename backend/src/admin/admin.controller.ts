import type { Request, Response, NextFunction } from "express"
import { loginAdmin } from "./admin.service";
import { sendSuccess } from "../utils/utils";

export async function loginAdminHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
        const { password } = req.body
        const token = await loginAdmin(password)

        res.cookie("adminToken", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: (parseInt(process.env.JWT_EXPIRES_IN!) || 1) * 60 * 60 * 1000,
            path: "/"
        })

        sendSuccess(res, "Login successful!")
    } catch(err) {
		next(err)
	}
}