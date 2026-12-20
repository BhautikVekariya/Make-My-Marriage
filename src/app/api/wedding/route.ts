import { NextResponse } from "next/server";
import {
  createWedding,
  getWeddingContext,
  weddingInput,
  updateWedding,
  weddingUpdateInput,
} from "@/modules/weddings/weddings";
import { requireUser } from "@/server/auth/sessions";
import { ApiError, readJson, requireSameOrigin, respond } from "@/server/http";

export const POST = respond(async (request) => {
  requireSameOrigin(request);
  const user = await requireUser();
  const input = await readJson(request, weddingInput);
  return NextResponse.json(
    { data: await createWedding(user._id, input) },
    { status: 201 },
  );
});

export const PATCH = respond(async (request) => {
  requireSameOrigin(request);
  const user = await requireUser();
  const input = await readJson(request, weddingUpdateInput);
  return NextResponse.json({ data: await updateWedding(user._id, input) });
});

export const GET = respond(async () => {
  const user = await requireUser();
  const context = await getWeddingContext(user._id);
  if (!context) throw new ApiError(404, "NOT_FOUND", "Wedding not found.");
  const { wedding } = context;
  const {
    brideName,
    groomName,
    title,
    description,
    weddingDate,
    timeZone,
    location,
    website,
    gallery,
    livestream,
  } = wedding;
  return NextResponse.json(
    {
      data: {
        id: wedding._id.toString(),
        brideName,
        groomName,
        title,
        description,
        weddingDate,
        timeZone,
        location,
        website,
        gallery: {
          isEnabled: gallery?.isEnabled,
          guestUploadsEnabled: gallery?.guestUploadsEnabled,
        },
        livestream,
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
});
