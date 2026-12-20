import "server-only";
import {
  Schema,
  model,
  models,
  type Model,
  type InferSchemaType,
} from "mongoose";
import { z } from "zod";
import { connectDatabase } from "@/server/db";
import { ApiError } from "@/server/http";
import { SessionModel } from "@/server/auth/sessions";
import { makeToken, hashToken } from "@/server/auth/tokens";
import { sendReset } from "@/server/email/reset";
import { signupInput } from "./accounts";
import { UserModel } from "./user";
import { hashPassword } from "./password";

export const forgotInput = signupInput.pick({ email: true });
export const resetInput = signupInput
  .pick({ password: true })
  .extend({ token: z.string().min(1).max(128) });
const schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true, expires: 0 },
    usedAt: Date,
  },
  {
    collection: "password_reset_tokens",
    timestamps: { createdAt: true, updatedAt: false },
  },
);
type Reset = InferSchemaType<typeof schema>;
export const ResetModel =
  (models.PasswordResetToken as Model<Reset> | undefined) ??
  model<Reset>("PasswordResetToken", schema);

export async function requestReset(email: string) {
  await connectDatabase();
  const user = await UserModel.findOne({
    emailNormalized: email.toLowerCase(),
  }).lean();
  if (!user) return;
  const token = makeToken();
  await ResetModel.create({
    userId: user._id,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + 1800000),
  });
  await sendReset(user.email, token);
}
function invalid() {
  return new ApiError(400, "INVALID_TOKEN", "This reset link is invalid.");
}
export async function resetPassword({
  token,
  password,
}: z.infer<typeof resetInput>) {
  const db = await connectDatabase();
  const filter = { tokenHash: hashToken(token), usedAt: null };
  const record = await ResetModel.findOne(filter).lean();
  if (!record) throw invalid();
  if (record.expiresAt.getTime() <= Date.now())
    throw new ApiError(400, "TOKEN_EXPIRED", "This link has expired.");
  const passwordHash = await hashPassword(password);
  await db.connection.transaction(async (session) => {
    const now = new Date();
    const claim = await ResetModel.updateOne(
      { ...filter, expiresAt: { $gt: now } },
      { $set: { usedAt: now } },
      { session },
    );
    if (!claim.modifiedCount) throw invalid();
    const userId = record.userId;
    const result = await UserModel.updateOne(
      { _id: userId },
      { $set: { passwordHash } },
      { session },
    );
    if (!result.matchedCount) throw invalid();
    await ResetModel.updateMany(
      { userId, usedAt: null },
      { $set: { usedAt: now } },
      { session },
    );
    await SessionModel.deleteMany({ userId }, { session });
  });
}
