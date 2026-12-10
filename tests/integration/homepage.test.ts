import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import Home from "@/app/page";

test("the homepage introduces the product and links to a labeled demo workspace", () => {
  const html = renderToStaticMarkup(createElement(Home));
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];

  expect(main).toMatch(
    /<h1\b[^>]*>\s*Your wedding\.<br\/>\s*<span\b[^>]*>Beautifully organized\.<\/span>\s*<\/h1>/,
  );
  expect(main).toContain('href="#demo"');
  expect(main).toContain('id="demo"');
  expect(main).toContain("Demo workspace");
  expect(main).toContain("Aarav &amp; Dhruvi");
});
