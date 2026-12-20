import { after } from "next/server";
import { forgotInput, requestReset } from "@/modules/auth/recovery";
import { limitAttempt } from "@/server/auth/rate-limit";
import { readJson, requireSameOrigin, respond } from "@/server/http";
export const POST = respond(async (request) => {
  requireSameOrigin(request);
  const input = await readJson(request, forgotInput);
  await limitAttempt("forgot", input.email.toLowerCase(), request, 3);
  after(async () => {
    try {
      await requestReset(input.email);
    } catch {
      console.error("Password reset delivery failed");
    }
  });
  return Response.json({ success: true });
});
