import express from "express"
import cors from "cors"
import { logger } from "./middleware/logger.middleware"
import { errorHandler } from "./middleware/error.middleware"
import { getPostgresPool } from "./pool.postgres"
import routerInvisible from "./invisible/invisible.routes"
import routerAdmin from "./admin/admin.routes"
//import { requireApiKey } from "./middleware/auth.middleware"
import cookieParser from "cookie-parser"

const app = express()
app.use(express.json())
app.use(cors({
	origin: process.env.NODE_ENV === "production"
		? "https://d3w1mqtvafqb1b.cloudfront.net"
		: "http://localhost:5173",
    methods: ["GET", "POST", "DELETE"],
    credentials: true
}))
app.use(cookieParser())

app.use(logger)

app.get("/", (_, res) => res.status(200).json({ message: "Welcome message!" }))
app.get("/health", (_, res) => {
	res.status(200).json({ status: "ok" })
})

app.use("/invisible", /*requireApiKey,*/ routerInvisible)
app.use("/admin", /*requireApiKey,*/ routerAdmin)

app.use(errorHandler)

process.once("SIGINT", async () => {
    await getPostgresPool().end()
	process.exitCode = 0
})

export default app