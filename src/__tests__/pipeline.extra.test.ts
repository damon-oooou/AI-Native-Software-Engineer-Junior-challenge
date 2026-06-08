import { describe, it, expect } from "vitest";
import { generate } from "../lib/pipeline";

describe("Bonus — persistent rate-limits are eventually abandoned", () => {
  it("returns status 'error' when every stream call returns a 429", async () => {
    const state = { calls: 0 };
    const res = await generate({
      behavior: "always-429", // This behavior simulates a persistent rate limit, causing every call to mockStream to throw a 429 error.
      advanceToNextStage: async () => {},
      reviewPasses: () => true,
    });
    // The pipeline should retry on transient errors, but eventually give up and return "error" if they persist.
    expect(res.status).toBe("error");
  });
});