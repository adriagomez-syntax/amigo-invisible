import { Router } from "express";
import { loginAdminHandler, logoutAdminHandler, verifyHandler } from "./admin.controller";
import { requireAdmin } from "../middleware/auth.middleware";

const router = Router()
router.get("/verify", requireAdmin, verifyHandler)
router.post("/login", loginAdminHandler)
router.post("/logout", requireAdmin, logoutAdminHandler)

export default router