import { describe, it } from "node:test";
import { strict as assert } from "node:assert";
import { PRESENCE_DURATIONS, presenceExpired, validateExpiration } from "./presence-expiration";

describe("worker presence expiration", () => {
  it("offers 30m, 1h, 4h, 12h, 24h, 7d and Never", () => {
    assert.deepEqual(PRESENCE_DURATIONS.map(choice => choice.seconds), [1800, 3600, 14400, 43200, 86400, 604800, null]);
  });
  it("accepts durations from 60 seconds through 7 days only", () => {
    assert.equal(validateExpiration(60), 60);
    assert.equal(validateExpiration(604800), 604800);
    for (const seconds of [59, 604801, NaN, Infinity]) assert.throws(() => validateExpiration(seconds));
  });
  it("Never and omitted duration do not expire", () => {
    assert.equal(validateExpiration(null), null);
    assert.equal(validateExpiration(), null);
    assert.equal(presenceExpired(null, 9999999999999), false);
  });
  it("expires at the exact deadline, not before", () => {
    const deadline = "2026-11-15T01:00:00.000Z";
    const now = Date.parse(deadline);
    assert.equal(presenceExpired(deadline, now - 1), false);
    assert.equal(presenceExpired(deadline, now), true);
    assert.equal(presenceExpired(deadline, now + 1), true);
  });
});