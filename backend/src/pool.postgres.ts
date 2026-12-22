import { Pool } from "pg";

let pool: Pool | null = null

export function getPostgresPool() {
	if (!pool) {
		pool = new Pool({
			host: process.env.DB_HOST,
			port: Number(process.env.DB_PORT || 5432),
			user: process.env.DB_USER,
			password: process.env.DB_PASSWORD,
			database: process.env.DB_NAME,
			max: 10
		})
	}

	return pool
}