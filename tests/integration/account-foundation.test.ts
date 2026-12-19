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
} from "@/modules/weddings/weddings";
import { WeddingModel, MembershipModel } from "@/modules/weddings/models";
import { requireSameOrigin } from "@/server/http";
import { connectDatabase } from "@/server/db";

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
