import test from "node:test";
import assert from "node:assert/strict";
import { calculateAnnualTotal } from "../js/donation.mjs";

test("calculateAnnualTotal handles missing monthly plan", () => {
  assert.equal(calculateAnnualTotal(undefined, 12), 0);
});
