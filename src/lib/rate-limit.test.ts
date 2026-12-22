import assert from "node:assert/strict";
import { test } from "node:test";
import { isRateLimited } from "./rate-limit.ts";

const minute = 60_000;

test("allows five tries in ten minutes, separately for each address", () => {
  for (let i = 0; i < 5; i++) assert.equal(isRateLimited("a", i * minute), false);
  assert.equal(isRateLimited("a", 5 * minute), true);
  assert.equal(isRateLimited("b", 5 * minute), false);
  assert.equal(isRateLimited("a", 10 * minute), false);
});
