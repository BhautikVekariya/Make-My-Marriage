import { randomUUID } from "node:crypto";
import mongoose from "mongoose";
import { afterAll, beforeAll, describe, expect, test, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  login,
  signup,
  signupInput,
  loginInput,
} from "@/modules/auth/accounts";
import { SessionModel } from "@/server/auth/sessions";
import { hashToken } from "@/server/auth/tokens";
import {
  createWedding,
  getWeddingContext,
  weddingInput,
  weddingUpdateInput,
  updateWedding,
} from "@/modules/weddings/weddings";
import { WeddingModel, MembershipModel } from "@/modules/weddings/models";
import { requireSameOrigin } from "@/server/http";
import { connectDatabase } from "@/server/db";

import {
  requestReset,
  resetPassword,
  ResetModel,
  resetInput,
} from "@/modules/auth/recovery";
import { sendReset } from "@/server/email/reset";
vi.mock("@/server/email/reset", () => ({ sendReset: vi.fn() }));

test("recovery uses the signup password bounds", () => {
  for (const length of [11, 12, 128, 129]) {
    expect(
      resetInput.safeParse({ token: "test", password: "a".repeat(length) })
        .success,
    ).toBe(length >= 12 && length <= 128);
  }
});

test("account validation explains blank names and overlong passwords", () => {
  const credentials = { email: "qa@example.com", password: "x".repeat(128) };
  expect(loginInput.safeParse(credentials).success).toBe(true);
  expect(
    signupInput.safeParse({ ...credentials, name: "   " }).error?.issues[0]
      .message,
  ).toBe("Please enter your name.");
  expect(
    loginInput.safeParse({ ...credentials, password: "x".repeat(129) }).error
      ?.issues[0].message,
  ).toBe("Use at most 128 characters for your password.");
});

const wedding = {
  brideName: "Dhruvi",
  groomName: "Aarav",
  weddingDate: "2028-02-29",
  timeZone: "Asia/Kolkata",
  location: { city: "Udaipur" },
};

test.each([
  [{ brideName: "   " }, "Please enter the bride’s name."],
  [{ groomName: "" }, "Please enter the groom’s name."],
  [{ location: { city: "   " } }, "Please enter the wedding city."],
] as const)(
  "explains blank wedding fields on create and edit: %o",
  (change, message) => {
    expect(
      weddingInput.safeParse({ ...wedding, ...change }).error?.issues[0]
        .message,
    ).toBe(message);
    expect(weddingUpdateInput.safeParse(change).error?.issues[0].message).toBe(
      message,
    );
  },
);

test("wedding setup requires both names, date, city and time zone without requiring title or description", () => {
  expect(weddingInput.safeParse(wedding).success).toBe(true);
  for (const key of [
    "brideName",
    "groomName",
    "weddingDate",
    "timeZone",
    "location",
  ]) {
    expect(
      weddingInput.safeParse({ ...wedding, [key]: undefined }).success,
    ).toBe(false);
  }
  for (const change of [
    { brideName: "  " },
    { groomName: " " },
    { weddingDate: "" },
    { timeZone: " " },
    { location: { city: "  " } },
    { location: { formattedAddress: "India" } },
  ]) {
    expect(weddingInput.safeParse({ ...wedding, ...change }).success).toBe(
      false,
    );
    expect(weddingUpdateInput.safeParse(change).success).toBe(false);
  }
  expect(weddingUpdateInput.safeParse({ description: "" }).success).toBe(true);
});

test("wedding setup accepts a chosen time zone and limits optional details", () => {
  const input = {
    ...wedding,
    timeZone: "Europe/Paris",
    title: "  Our wedding  ",
    description: " Join us! ",
  };
  expect(weddingInput.parse(input)).toMatchObject({
    timeZone: "Europe/Paris",
    title: "Our wedding",
    description: "Join us!",
  });
  expect(
    weddingInput.safeParse({ ...input, title: "a".repeat(151) }).success,
  ).toBe(false);
  expect(
    weddingInput.safeParse({ ...input, description: "a".repeat(2001) }).success,
  ).toBe(false);
});

test("wedding input rejects invalid dates, time zones and client-provided tenant IDs", () => {
  expect(weddingInput.safeParse(wedding).success).toBe(true);
  expect(
    weddingInput.safeParse({ ...wedding, weddingDate: "2027-02-29" }).success,
  ).toBe(false);
  expect(
    weddingInput.safeParse({ ...wedding, timeZone: "Unknown/City" }).success,
  ).toBe(false);
  expect(
    weddingInput.safeParse({ ...wedding, weddingId: "another-wedding" })
      .success,
  ).toBe(false);
});

test("wedding updates allow clearing text but reject invalid or out-of-scope changes", () => {
  expect(
    weddingUpdateInput.parse({
      title: "  ",
      description: "",
      timeZone: "Europe/Paris",
    }),
  ).toEqual({ title: "", description: "", timeZone: "Europe/Paris" });
  for (const change of [
    {},
    { timeZone: "Bad/Zone" },
    { weddingId: "other" },
    { website: { slug: "other" } },
    { title: "x".repeat(151) },
  ]) {
    expect(weddingUpdateInput.safeParse(change).success).toBe(false);
  }
});

test("rejects cross-origin account mutations before doing any database work", () => {
  const request = new Request("https://planner.example/api/auth/signup", {
    method: "POST",
    headers: { origin: "https://other.example" },
  });
  expect(() => requireSameOrigin(request)).toThrow(
    expect.objectContaining({ code: "FORBIDDEN" }),
  );
});

const testUri = process.env.MONGODB_TEST_URI;
describe.skipIf(!testUri)("transactional account foundation", () => {
  const databaseName = `mmm_test_${randomUUID().replaceAll("-", "")}`;
  const oldUri = process.env.MONGODB_URI;

  beforeAll(async () => {
    if (!testUri) throw new Error("MONGODB_TEST_URI is required");
    const uri = new URL(testUri);
    uri.pathname = `/${databaseName}`;
    process.env.MONGODB_URI = uri.toString();
    await connectDatabase();
    expect(mongoose.connection.name).toBe(databaseName);
  });

  afterAll(async () => {
    try {
      if (mongoose.connection.name === databaseName)
        await mongoose.connection.dropDatabase();
    } finally {
      await mongoose.disconnect();
      if (oldUri === undefined) delete process.env.MONGODB_URI;
      else process.env.MONGODB_URI = oldUri;
    }
  });

  test("recovery expires, consumes links once and revokes existing sessions", async () => {
    const email = "recover@example.test";
    const password = "my-old-password";
    const account = await signup({ name: "Test", email, password });
    await requestReset("missing@example.test");
    expect(sendReset).not.toHaveBeenCalled();
    await requestReset(email.toUpperCase());
    const first = vi.mocked(sendReset).mock.calls[0][1];
    await ResetModel.updateOne(
      { tokenHash: hashToken(first) },
      { expiresAt: new Date(Date.now() - 1000) },
    );
    await expect(
      resetPassword({ token: first, password }),
    ).rejects.toMatchObject({ code: "TOKEN_EXPIRED" });
    await requestReset(email);
    await requestReset(email);
    const next = {
      token: vi.mocked(sendReset).mock.calls[1][1],
      password: "new-secure-password",
    };
    const results = await Promise.allSettled([
      resetPassword(next),
      resetPassword(next),
    ]);
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    await expect(
      resetPassword({ ...next, token: vi.mocked(sendReset).mock.calls[2][1] }),
    ).rejects.toMatchObject({ code: "INVALID_TOKEN" });
    expect(
      await SessionModel.exists({ userId: account.data.user.id }),
    ).toBeNull();
    await expect(login({ email, password })).rejects.toMatchObject({
      code: "UNAUTHENTICATED",
    });
    await expect(
      login({ email, password: next.password }),
    ).resolves.toBeDefined();
  }, 20000);

  test("normalizes email, protects the session token, and creates one Admin wedding under concurrent onboarding", async () => {
    const password = "a-long-test-password";
    const { data, session } = await signup({
      name: "Wedding Planner",
      email: "Planner@example.test",
      password,
    });
    expect(data.hasWedding).toBe(false);
    expect(await SessionModel.exists({ tokenHash: session.token })).toBeNull();
    expect(
      await SessionModel.exists({ tokenHash: hashToken(session.token) }),
    ).not.toBeNull();

    const userId = new mongoose.Types.ObjectId(data.user.id);
    const outcomes = await Promise.allSettled([
      createWedding(userId, wedding),
      createWedding(userId, wedding),
    ]);
    expect(
      outcomes.filter((outcome) => outcome.status === "fulfilled"),
    ).toHaveLength(1);
    expect(outcomes).toContainEqual(
      expect.objectContaining({
        status: "rejected",
        reason: expect.objectContaining({ code: "ALREADY_HAS_WEDDING" }),
      }),
    );
    await expect(
      updateWedding(new mongoose.Types.ObjectId(), { title: "Unauthorized" }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    await updateWedding(userId, {
      title: "New",
      description: "Welcome",
      timeZone: "Europe/Paris",
    });
    const slug = (await getWeddingContext(userId))?.wedding.website?.slug;
    await updateWedding(userId, {
      location: { city: "Udaipur", country: "India" },
    });
    await updateWedding(userId, {
      title: "",
      brideName: "Diya",
      groomName: "Raj",
      weddingDate: "2029-02-01",
      location: { city: "Jaipur" },
    });
    const saved = (await getWeddingContext(userId))?.wedding;
    expect(saved?.title).toBeUndefined();
    expect(saved).toMatchObject({
      description: "Welcome",
      timeZone: "Europe/Paris",
      brideName: "Diya",
      groomName: "Raj",
      weddingDate: "2029-02-01",
      location: { city: "Jaipur", country: "India" },
      website: { slug },
    });
    expect(await WeddingModel.countDocuments()).toBe(1);
    expect(await MembershipModel.countDocuments()).toBe(1);
    expect((await getWeddingContext(userId))?.membership.role).toBe("ADMIN");
    expect(await getWeddingContext(new mongoose.Types.ObjectId())).toBeNull();
    expect(
      (await login({ email: "planner@example.test", password })).data
        .hasWedding,
    ).toBe(true);
    await expect(
      login({ email: "planner@example.test", password: "wrong" }),
    ).rejects.toMatchObject({ code: "UNAUTHENTICATED" });
  }, 15000);
});
