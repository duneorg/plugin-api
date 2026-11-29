import { MIN_CORE_VERSION } from "../src/mod.ts";

// Published plugins set `requiresCore` to this constant and resolve this package
// by range, so a 1.x release that raises it makes core skip them.
Deno.test("MIN_CORE_VERSION does not move within 1.x", () => {
  if (MIN_CORE_VERSION !== "0.37.0") {
    throw new Error(`MIN_CORE_VERSION is ${MIN_CORE_VERSION}, expected 0.37.0`);
  }
});
