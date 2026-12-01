import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { env } from "../config/env";
import { authConfig } from "../config/authConfig";

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean>{
    return bcrypt.compare(password, hash)
}

export function createAuthToken(userId: number) {
  return jwt.sign({ sub: String(userId) }, env.JWT_SECRET, {
    expiresIn: `${authConfig.tokenDays}d`,
  });
}

export function verifyAuthToken(token: string) {
  try {
    const payload = jwt.verify(token, env.JWT_SECRET)
    return typeof payload === "object" && payload.sub ?  Number(payload.sub): null
  } catch {
    return null;
  }
}