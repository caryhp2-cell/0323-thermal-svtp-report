import { describe, it, expect } from "vitest";
import { greet } from "../src/index";

describe("greet", () => {
  it("should return default greeting", () => {
    expect(greet()).toBe("Hello, World!");
  });

  it("should greet by name", () => {
    expect(greet("GitHub")).toBe("Hello, GitHub!");
  });
});
