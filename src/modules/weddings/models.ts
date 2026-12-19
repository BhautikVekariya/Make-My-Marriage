import "server-only";
import {
  Schema,
  model,
  models,
  type InferSchemaType,
  type Model,
} from "mongoose";

const membershipSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, required: true, unique: true },
    weddingId: { type: Schema.Types.ObjectId, required: true },
    role: { type: String, enum: ["ADMIN", "MANAGER"], required: true },
    joinedAt: { type: Date, required: true },
  },
  { collection: "wedding_memberships", timestamps: true },
);
membershipSchema.index({ weddingId: 1, userId: 1 }, { unique: true });
membershipSchema.index({ weddingId: 1, role: 1 });
type Membership = InferSchemaType<typeof membershipSchema>;
export const MembershipModel =
  (models.WeddingMembership as Model<Membership> | undefined) ??
  model<Membership>("WeddingMembership", membershipSchema);

const weddingSchema = new Schema(
  {
    brideName: { type: String, required: true },
    groomName: { type: String, required: true },
    title: String,
    description: String,
    weddingDate: { type: String, required: true },
    timeZone: { type: String, required: true },
    location: {
      formattedAddress: String,
      city: String,
      state: String,
      country: String,
      latitude: Number,
      longitude: Number,
      googlePlaceId: String,
    },
    website: {
      slug: { type: String, required: true, unique: true },
      theme: { type: String, default: "CLASSIC" },
      isPublished: { type: Boolean, default: false },
    },
    gallery: {
      tokenHash: { type: String, required: true, unique: true, select: false },
      isEnabled: { type: Boolean, default: true },
      guestUploadsEnabled: { type: Boolean, default: true },
    },
    livestream: {
      youtubeUrl: { type: String, default: null },
      isEnabled: { type: Boolean, default: false },
    },
    createdByUserId: { type: Schema.Types.ObjectId, required: true },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);
type Wedding = InferSchemaType<typeof weddingSchema>;
export const WeddingModel =
  (models.Wedding as Model<Wedding> | undefined) ??
  model<Wedding>("Wedding", weddingSchema);
