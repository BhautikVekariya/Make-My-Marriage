import { NextResponse } from "next/server";
import { login, loginInput } from "@/modules/auth/accounts";
import { setSessionCookie } from "@/server/auth/sessions";
import { limitAttempt } from "@/server/auth/rate-limit";
import { readJson, requireSameOrigin, respond } from "@/server/http";

export const POST = respond(async (request) => {
  requireSameOrigin(request);
  const input = await readJson(request, loginInput);
  await limitAttempt("login", input.email.toLowerCase(), request, 10);
  const { session, data } = await login(input);
  await setSessionCookie(session);
  return NextResponse.json({ data }, { status: 200 });
});
