import { assertEquals } from "jsr:@std/assert@^1";
import { AuthoringError, isAuthoringError } from "../src/mod.ts";

Deno.test("isAuthoringError recognises the error, and one made by another copy of the package", () => {
  assertEquals(isAuthoringError(new AuthoringError("no", 403)), true);
  const foreign = Object.assign(new Error("no"), {
    name: "AuthoringError",
    status: 403,
  });
  assertEquals(isAuthoringError(foreign), true);
  assertEquals(isAuthoringError(new Error("no")), false);
  assertEquals(
    isAuthoringError({ name: "AuthoringError", status: 403 }),
    false,
  );
  assertEquals(isAuthoringError(null), false);
});

Deno.test("AuthoringError carries its HTTP status, 400 by default", () => {
  assertEquals(new AuthoringError("x").status, 400);
  assertEquals(new AuthoringError("x", 415).status, 415);
});
