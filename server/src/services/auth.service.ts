import { fail, success } from "../utils/sendResult";
import { authConfig } from "../config/authConfig";
import * as userService from "./user.service";
import { LoginInput, RegisterInput } from "../types/auth.types";
import { createAuthToken } from "../utils/crypto";

export async function register({name, email, password}: RegisterInput) {
  if (!name || name.length > 100) return fail(400, "Name is required (max 100 characters).");
  if (!email.includes("@")) return fail(400, "Invalid email address.");
  if (password.length < authConfig.minPasswordLength)
    return fail(400, `Password must be at least ${authConfig.minPasswordLength} characters.`);

  if (await userService.existingUser(email))
    return fail(409, "An account already exists. Please log in.");

  const user = await userService.createUser(name, email, password);
  return success(user, 201);
}

export async function login({email, password}: LoginInput) {
  if(!email.includes("@")) return fail(400, "Invalid email address.");
  if(!password) return fail(400, "Password is required.");

  const user = await userService.getUserByEmail(email);
  if (!user || !(await userService.verifyPassword(password, user.password))) {
    return fail(401, "Invalid email or password.");
  }

  const token = createAuthToken(user.id)

  return success({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token: token,
  });
}
