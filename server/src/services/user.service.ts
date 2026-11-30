import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";
import { hashPassword } from "../utils/crypto";

export async function existingUser(email: string): Promise<boolean> {
  const user = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  return user.length > 0;
}

export async function createUser(
  name: string,
  email: string,
  password: string,
) {
  const [newUser] = await db
    .insert(users)
    .values({
      name: name,
      email: email,
      password: await hashPassword(password),
    })
    .returning({ id: users.id, name: users.name, email: users.email });

  return newUser;
}
