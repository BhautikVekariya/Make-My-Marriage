import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { FlowForm } from "./flow-form";

test("wedding setup distinguishes creating a wedding from editing one", () => {
  const settings = {
    brideName: "Asha",
    groomName: "Kabir",
    weddingDate: "2028-02-29",
    city: "Udaipur",
    timeZone: "Asia/Kolkata",
    title: "",
    description: "",
  };
  expect(renderToStaticMarkup(<FlowForm flow="wedding" />)).toContain(
    ">Create wedding</button>",
  );
  expect(
    renderToStaticMarkup(<FlowForm flow="wedding" settings={settings} />),
  ).toContain(">Save and continue</button>");
});
