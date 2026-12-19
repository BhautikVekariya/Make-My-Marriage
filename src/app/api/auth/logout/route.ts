import { NextResponse } from "next/server";
import { endSession } from "@/server/auth/sessions";
import { requireSameOrigin, respond } from "@/server/http";

export const POST = respond(async (request) => {
  requireSameOrigin(request);
  await endSession();
  return NextResponse.json({ success: true });
});
