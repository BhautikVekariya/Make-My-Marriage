import "server-only";
import { z } from "zod";
import type { Types } from "mongoose";
import { connectDatabase, isDuplicateKey } from "@/server/db";
import { ApiError } from "@/server/http";
import { hashToken, makeToken } from "@/server/auth/tokens";
import { MembershipModel, WeddingModel } from "./models";

const label = z.string().trim().min(1).max(150);
export const weddingInput = z.strictObject({
  brideName: label,
  groomName: label,
  title: label.optional(),
  description: z.string().trim().max(2000).optional(),
  weddingDate: z.iso.date(),
  timeZone: label.refine((value) => {
    try {
      new Intl.DateTimeFormat("en", { timeZone: value });
      return true;
    } catch {
      return false;
    }
  }, "Enter a valid time zone."),
  location: z
    .strictObject({
      formattedAddress: label.optional(),
      city: label.optional(),
      state: label.optional(),
      country: label.optional(),
      latitude: z.number().min(-90).max(90).optional(),
      longitude: z.number().min(-180).max(180).optional(),
      googlePlaceId: label.optional(),
    })
    .refine(
      (location) => location.city || location.formattedAddress,
      "Enter your wedding location.",
    ),
});

export async function getWeddingContext(userId: Types.ObjectId) {
  const membership = await MembershipModel.findOne({ userId }).lean();
  if (!membership) return null;
  const wedding = await WeddingModel.findOne({
    _id: membership.weddingId,
    deletedAt: null,
  }).lean();
  return wedding ? { membership, wedding } : null;
}

export async function createWedding(
  userId: Types.ObjectId,
  input: z.infer<typeof weddingInput>,
) {
  const database = await connectDatabase();
  await Promise.all([WeddingModel.init(), MembershipModel.init()]);
  const alreadyHasWedding = () =>
    new ApiError(
      409,
      "ALREADY_HAS_WEDDING",
      "You already belong to a wedding.",
    );
  const names = `${input.brideName}-${input.groomName}`
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
  const date = input.weddingDate.split("-").reverse().join("");
  const baseSlug = `${names || "wedding"}-${date}`;
  for (let attempt = 0; attempt < 4; attempt++) {
    const slug =
      attempt === 0
        ? baseSlug
        : `${baseSlug}-${makeToken().slice(0, 8).toLowerCase()}`;
    try {
      return await database.connection.transaction(async (session) => {
        if (await MembershipModel.exists({ userId }).session(session))
          throw alreadyHasWedding();
        const wedding = new WeddingModel({
          ...input,
          createdByUserId: userId,
          website: { slug },
          gallery: { tokenHash: hashToken(makeToken()) },
        });
        await wedding.save({ session });
        await new MembershipModel({
          userId,
          weddingId: wedding._id,
          role: "ADMIN",
          joinedAt: new Date(),
        }).save({ session });
        return {
          id: wedding.id as string,
          brideName: wedding.brideName,
          groomName: wedding.groomName,
          weddingDate: wedding.weddingDate,
          website: { slug },
        };
      });
    } catch (error) {
      if (!isDuplicateKey(error)) throw error;
      if (await MembershipModel.exists({ userId })) throw alreadyHasWedding();
      if (attempt === 3) throw error;
    }
  }
  throw new Error("Could not allocate wedding slug");
}
