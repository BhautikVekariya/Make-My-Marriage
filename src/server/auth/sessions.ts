import "server-only";
import { cookies } from "next/headers";
import {
  Schema,
  model,
  models,
  type InferSchemaType,
  type Model,
  type ClientSession,
  type Types,
} from "mongoose";
import { connectDatabase } from "@/server/db";
import { ApiError } from "@/server/http";
import { UserModel } from "@/modules/auth/user";
import { hashToken, makeToken } from "./tokens";

const cookieName = "mmm_session";
const lifetime = 1000 * 60 * 60 * 24 * 30;
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;
const sessionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);
type Session = InferSchemaType<typeof sessionSchema>;
export const SessionModel =
  (models.Session as Model<Session> | undefined) ??
  model<Session>("Session", sessionSchema);

export async function createSession(
  userId: Types.ObjectId,
  transaction?: ClientSession,
) {
  const token = makeToken();
  const expiresAt = new Date(Date.now() + lifetime);
  await SessionModel.create(
    [{ userId, tokenHash: hashToken(token), expiresAt }],
    { session: transaction },
  );
  return { token, expiresAt };
}

export async function setSessionCookie(
  session: Awaited<ReturnType<typeof createSession>>,
) {
  (await cookies()).set(cookieName, session.token, {
    ...cookieOptions,
    expires: session.expiresAt,
  });
}

export async function getUser() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !/^[\w-]{43}$/.test(token)) return null;
  await connectDatabase();
  const session = await SessionModel.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  }).lean();
  if (!session) return null;
  return UserModel.findById(session.userId).lean();
}

export async function requireUser() {
  const user = await getUser();
  if (!user) throw new ApiError(401, "UNAUTHENTICATED", "Please log in.");
  return user;
}

export async function endSession() {
  await requireUser();
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) await SessionModel.deleteOne({ tokenHash: hashToken(token) });
  jar.set(cookieName, "", { ...cookieOptions, maxAge: 0 });
}
