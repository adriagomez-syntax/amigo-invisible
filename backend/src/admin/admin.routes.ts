import { Router } from "express";
import { loginAdminHandler } from "./admin.controller";

const router = Router()
router.post("/login", loginAdminHandler)

export default router