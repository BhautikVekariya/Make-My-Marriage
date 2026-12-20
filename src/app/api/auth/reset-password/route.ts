import { resetInput, resetPassword } from "@/modules/auth/recovery";
import { limitAttempt } from "@/server/auth/rate-limit";
import { readJson, requireSameOrigin, respond } from "@/server/http";
export const POST = respond(async (request) => {
  requireSameOrigin(request);
  const input = await readJson(request, resetInput);
  await limitAttempt("reset", input.token, request, 10);
  await resetPassword(input);
  return Response.json({ success: true });
});
