import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import WorkspacePage from "./page";
import OnboardingPage from "../onboarding/page";
import { getWeddingContext } from "@/modules/weddings/weddings";

vi.mock("@/server/auth/sessions", () => ({
  getUser: async () => ({ _id: "member", name: "Planner" }),
}));

vi.mock("@/modules/weddings/weddings", () => ({
  getWeddingContext: vi.fn(async () => ({
    membership: { role: "ADMIN" },
    wedding: {
      brideName: "Asha",
      groomName: "Kabir",
      weddingDate: "2028-02-29",
      location: { city: "Udaipur" },
      timeZone: "Asia/Kolkata",
      title: "Our wedding",
      description: "Join us",
    },
  })),
}));

test("the dashboard links back to prefilled wedding setup", async () => {
  const dashboard = renderToStaticMarkup(await WorkspacePage());
  expect(dashboard).toContain("Your wedding is ready");
  expect(dashboard).toContain("Asha");
  expect(dashboard).toContain("Kabir");
  expect(dashboard).toContain("Udaipur");
  expect(dashboard).toContain('href="/onboarding"');
  expect(dashboard).toContain("Edit wedding details");
  const setup = renderToStaticMarkup(await OnboardingPage());
  for (const value of [
    "Asha",
    "Kabir",
    "2028-02-29",
    "Udaipur",
    "Asia/Kolkata",
    "Our wedding",
    "Join us",
  ]) {
    expect(setup).toContain(value);
  }
});

test("members without a wedding are directed to setup", async () => {
  vi.mocked(getWeddingContext).mockResolvedValueOnce(null);
  await expect(WorkspacePage()).rejects.toMatchObject({
    digest: expect.stringContaining(";/onboarding;"),
  });
});
