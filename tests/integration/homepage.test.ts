import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import Home from "@/app/page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
const auth = vi.hoisted(() => ({
  getUser: vi.fn(),
  getWeddingContext: vi.fn(),
}));
vi.mock("@/server/auth/sessions", () => auth);
vi.mock("@/modules/weddings/weddings", () => auth);

test.each([true, false])("homepage with membership %s", async (member) => {
  auth.getUser.mockResolvedValueOnce({
    _id: "u",
    name: "Asha Dev Rao",
    email: "asha@example.com",
  });
  auth.getWeddingContext.mockResolvedValueOnce(member ? {} : null);
  const html = renderToStaticMarkup(await Home());
  expect(auth.getWeddingContext).toHaveBeenCalledWith("u");
  expect(html).toContain(">AR<");
  expect(html).toContain("asha@example.com");
  expect(html).toContain("Sign out");
  expect(html).toContain('href="/onboarding"');
  expect(html.includes('href="/app"')).toBe(member);
  expect(html.includes("Wedding Settings")).toBe(member);
  expect(html.includes("Complete setup")).toBe(!member);
  expect(html).not.toContain('href="/signup"');
});
test("the homepage introduces the product and links to a labeled demo workspace", async () => {
  const html = renderToStaticMarkup(await Home());
  expect(html).toContain('href="/signup"');
  expect(html).toContain('href="/login"');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];

  expect(main).toMatch(
    /<h1\b[^>]*>\s*Your wedding\.<br\/>\s*<span\b[^>]*>Beautifully organized\.<\/span>\s*<\/h1>/,
  );
  expect(main).toContain('href="#demo"');
  expect(main).toContain('id="demo"');
  expect(main).toContain("Demo workspace");
  expect(main).toContain("Aarav &amp; Dhruvi");
});
