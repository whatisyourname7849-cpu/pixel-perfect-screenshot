import { describe, expect, it } from "vitest";

import { isPasswordCorrect } from "@/content/birthday";

describe("secret message password", () => {
  it("unlocks with brocode, ignoring case and surrounding spaces", () => {
    expect(isPasswordCorrect("brocode")).toBe(true);
    expect(isPasswordCorrect("  BroCode ")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isPasswordCorrect("")).toBe(false);
    expect(isPasswordCorrect("bro code")).toBe(false);
    expect(isPasswordCorrect("password")).toBe(false);
  });
});
