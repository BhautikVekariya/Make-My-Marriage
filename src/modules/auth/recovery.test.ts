import { expect, test, vi, afterEach } from "vitest";
import { sendReset } from "@/server/email/reset";
import { resetPassword, ResetModel } from "./recovery";
import { hashToken } from "@/server/auth/tokens";
vi.mock("server-only", () => ({}));
vi.mock("@/server/db", () => ({ connectDatabase: vi.fn() }));
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
test("links use the configured origin and carry the secret only in the fragment", async () => {
  vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://planner.example");
  vi.stubEnv("RESEND_API_KEY", "test");
  vi.stubEnv("EMAIL_FROM", "hello@example.test");
  const fetchMock = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", fetchMock);
  await sendReset("recipient@example.test", "sample");
  expect(fetchMock).toHaveBeenCalledWith(
    "https://api.resend.com/emails",
    expect.objectContaining({
      body: expect.stringContaining(
        "https://planner.example/reset-password#sample",
      ),
    }),
  );
});
test.each([
  [null, "INVALID_TOKEN"],
  [{ expiresAt: new Date(0) }, "TOKEN_EXPIRED"],
] as const)(
  "rejects unavailable reset records before changing credentials (%s)",
  async (record, code) => {
    const lookup = vi
      .spyOn(ResetModel, "findOne")
      .mockReturnValue({ lean: async () => record } as unknown as ReturnType<
        typeof ResetModel.findOne
      >);
    await expect(
      resetPassword({ token: "sample", password: "a long password" }),
    ).rejects.toMatchObject({ code });
    expect(lookup).toHaveBeenCalledWith({
      tokenHash: hashToken("sample"),
      usedAt: null,
    });
  },
);
