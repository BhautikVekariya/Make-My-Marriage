import "server-only";
import { z } from "zod";
import { connectDatabase, isDuplicateKey } from "@/server/db";
import { ApiError } from "@/server/http";
import { createSession, SessionModel } from "@/server/auth/sessions";
import { MembershipModel } from "@/modules/weddings/models";
import { UserModel } from "./user";
import { hashPassword, verifyPassword } from "./password";

const email = z.string().trim().max(254).pipe(z.email());
const password = z
  .string()
  .min(1)
  .max(128, "Use at most 128 characters for your password.");
export const loginInput = z.strictObject({ email, password });
export const signupInput = loginInput.extend({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  password: password.min(12),
});

export function publicUser(user: {
  _id: { toString(): string };
  name: string;
  email: string;
}) {
  return { id: user._id.toString(), name: user.name, email: user.email };
}

export async function signup({
  name,
  email,
  password,
}: z.infer<typeof signupInput>) {
  const db = await connectDatabase();
  await Promise.all([UserModel.init(), SessionModel.init()]);
  const passwordHash = await hashPassword(password);
  try {
    return await db.connection.transaction(async (transaction) => {
      const user = new UserModel({
        name,
        email,
        emailNormalized: email.toLowerCase(),
        passwordHash,
      });
      await user.save({ session: transaction });
      const session = await createSession(user._id, transaction);
      return { session, data: { user: publicUser(user), hasWedding: false } };
    });
  } catch (error) {
    if (isDuplicateKey(error))
      throw new ApiError(
        409,
        "EMAIL_ALREADY_EXISTS",
        "An account already uses this email.",
      );
    throw error;
  }
}

export async function login({ email, password }: z.infer<typeof loginInput>) {
  await connectDatabase();
  const user = await UserModel.findOne({ emailNormalized: email.toLowerCase() })
    .select("+passwordHash")
    .lean();
  if (!(await verifyPassword(password, user?.passwordHash)) || !user) {
    throw new ApiError(401, "UNAUTHENTICATED", "Invalid email or password.");
  }
  const hasWedding = Boolean(
    await MembershipModel.exists({ userId: user._id }),
  );
  const session = await createSession(user._id);
  return { session, data: { user: publicUser(user), hasWedding } };
}
