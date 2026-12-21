import { Router } from "express"
import { createGroupHandler, deleteGroupHandler, getAssingmentHandler, getParticipantsHandler } from "./invisible.controller"
import { requireAdmin } from "../middleware/auth.middleware"

const router = Router()

router.post("/create", requireAdmin, createGroupHandler)
router.get("/group/:id", requireAdmin, getParticipantsHandler)
router.delete("/group/:id", requireAdmin, deleteGroupHandler)
router.get("/:id", getAssingmentHandler)

export default router