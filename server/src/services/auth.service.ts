import { fail, success } from "../utils/sendResult";
import { authConfig } from "../config/authConfig";
import * as userService from "./user.service";

export async function register(name: string, email: string, password: string) {
  if (!name || name.length > 100) return fail(400, "Name is required (max 100 characters).");
  if (!email.includes("@")) return fail(400, "Invalid email address.");
  if (password.length < authConfig.minPasswordLength)
    return fail(400, `Password must be at least ${authConfig.minPasswordLength} characters.`);

  if (await userService.existingUser(email))
    return fail(409, "An account already exists. Please log in.");

  const user = await userService.createUser(name, email, password);
  return success(user, 201);
}