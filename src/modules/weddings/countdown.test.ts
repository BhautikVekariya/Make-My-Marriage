import { expect, test } from "vitest";
import { weddingCountdown } from "./countdown";
test("counts calendar days in the wedding time zone", () => {
  const now = new Date("2027-02-13T19:00:00Z");
  expect(weddingCountdown("2027-02-14", "Asia/Kolkata", now)).toBe(
    "Today is your wedding day",
  );
  expect(weddingCountdown("2027-02-14", "America/New_York", now)).toBe(
    "1 day to go",
  );
  expect(weddingCountdown("2027-02-12", "Asia/Kolkata", now)).toBe(
    "Celebrated 2 days ago",
  );
  expect(
    weddingCountdown(
      "2027-03-15",
      "America/New_York",
      new Date("2027-03-13T18:00:00Z"),
    ),
  ).toBe("2 days to go");
});
