import "server-only";
import {
  Schema,
  model,
  models,
  type InferSchemaType,
  type Model,
} from "mongoose";
import { connectDatabase, isDuplicateKey } from "@/server/db";
import { ApiError } from "@/server/http";
import { hashToken } from "./tokens";

const schema = new Schema({
  _id: String,
  count: Number,
  expiresAt: { type: Date, required: true, expires: 0 },
});
type Bucket = InferSchemaType<typeof schema>;
const BucketModel =
  (models.AuthRateLimit as Model<Bucket> | undefined) ??
  model<Bucket>("AuthRateLimit", schema);

export async function limitAttempt(
  action: string,
  email: string,
  request: Request,
  limit: number,
) {
  await connectDatabase();
  const window = Math.floor(Date.now() / 600000);
  const ip = process.env.VERCEL ? request.headers.get("x-real-ip") : null;
  const keys = [`account:${email}`, ip ? `ip:${ip}` : "shared"];
  for (const [index, key] of keys.entries()) {
    const filter = { _id: hashToken(`${action}:${window}:${key}`) };
    const update = {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: new Date((window + 1) * 600000) },
    };
    const bucket = await BucketModel.findOneAndUpdate(filter, update, {
      upsert: true,
      returnDocument: "after",
    }).catch((error: unknown) => {
      if (!isDuplicateKey(error)) throw error;
      return BucketModel.findOneAndUpdate(filter, update, {
        returnDocument: "after",
      });
    });
    if ((bucket?.count ?? Infinity) > (index === 0 ? limit : 10 * limit)) {
      throw new ApiError(
        429,
        "RATE_LIMITED",
        "Too many attempts. Please try again later.",
      );
    }
  }
}
