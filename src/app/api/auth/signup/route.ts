import { NextResponse } from "next/server";
import { signup, signupInput } from "@/modules/auth/accounts";
import { setSessionCookie } from "@/server/auth/sessions";
import { limitAttempt } from "@/server/auth/rate-limit";
import { readJson, requireSameOrigin, respond } from "@/server/http";

export const POST = respond(async (request) => {
  requireSameOrigin(request);
  const input = await readJson(request, signupInput);
  await limitAttempt("signup", input.email.toLowerCase(), request, 5);
  const { session, data } = await signup(input);
  await setSessionCookie(session);
  return NextResponse.json({ data }, { status: 201 });
});
