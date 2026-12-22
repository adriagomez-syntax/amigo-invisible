import bcrypt from "bcryptjs"
import jwt, { SignOptions } from "jsonwebtoken"
import { NotAllowed, ValidationError } from "../utils/errors"

export async function loginAdmin(password: unknown): Promise<string> {

    if (typeof password !== "string" || password.length <= 0) {
        throw new ValidationError("Invalid password")
    }

    const adminPasswordHash = process.env.ADMIN_PASS
    const jwtSecret = process.env.JWT_SECRET

    if (!adminPasswordHash || !jwtSecret) {
        throw new Error("Authentication configuration missing")
    }

    const passwordMatches = await bcrypt.compare(
        password,
        adminPasswordHash
    );

    if (!passwordMatches) {
        throw new NotAllowed("Invalid credentials");
    }

    const expiresIn = (process.env.JWT_EXPIRES_IN || "1h") as SignOptions["expiresIn"];

    const token = jwt.sign(
        { role: "admin" },
        jwtSecret,
        { expiresIn }
    );

    return token;
}