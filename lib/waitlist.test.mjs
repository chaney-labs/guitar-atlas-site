import assert from "node:assert/strict";
import { test } from "node:test";
import {
  cleanUtmSource,
  createLimiter,
  isSameOrigin,
  normalizeEmail,
  parseStatus,
} from "./waitlist.ts";

test("normalizeEmail trims and lower-cases a real address", () => {
  assert.equal(normalizeEmail("  First.Last+Tag@Example.COM\n"), "first.last+tag@example.com");
  assert.equal(normalizeEmail("o'brien@mail.example.co.uk"), "o'brien@mail.example.co.uk");
  assert.equal(normalizeEmail("a@xn--mller-kva.example"), "a@xn--mller-kva.example");
  const longest = `ab@${"b.".repeat(124)}com`.slice(0, 254);
  assert.equal(longest.length, 254);
  assert.equal(normalizeEmail(longest), longest);
});

test("normalizeEmail refuses what isn't one", () => {
  for (const bad of [
    "", "   ", "plain", "@example.com", "a@", "a@nodot", "a@b.c", "a@example..com",
    "a@example.com.", "a@1.2.3.4", "a b@example.com", "a@b@example.com",
    "a@example.com\nb@example.com", '"a"@example.com', "<a@example.com>",
    "jörg@example.com", "a@example.com\u200B", "=1+1@example.com",
    `${"a".repeat(65)}@example.com`, `a@${"b.".repeat(125)}com`, // 255 characters
    `a@${"b".repeat(100_000)}`,
  ]) {
    assert.equal(normalizeEmail(bad), null, JSON.stringify(bad.slice(0, 40)));
  }
});

test("cleanUtmSource keeps only safe characters, capped", () => {
  assert.equal(cleanUtmSource("Instagram_Bio-1"), "instagram_bio-1");
  assert.equal(cleanUtmSource('<b>"x"; drop'), "bxdrop");
  assert.equal(cleanUtmSource(["first", "second"]), "first");
  assert.equal(cleanUtmSource(undefined), "");
  assert.equal(cleanUtmSource("x".repeat(500)).length, 40);
});

test("parseStatus accepts only our own statuses", () => {
  assert.equal(parseStatus("busy"), "busy");
  for (const other of ["joined", "", undefined, null, ["ok"], "__proto__"]) {
    assert.equal(parseStatus(other), null);
  }
});

test("isSameOrigin", () => {
  const same = (headers) => isSameOrigin(new Headers(headers));
  const host = "www.example.com";
  assert.equal(same({ host, "sec-fetch-site": "same-origin" }), true);
  assert.equal(same({ host, "sec-fetch-site": "cross-site", origin: `https://${host}` }), false);
  assert.equal(same({ host, "sec-fetch-site": "same-site" }), false);
  assert.equal(same({ host, origin: `https://${host}` }), true);
  assert.equal(same({ host: "internal", "x-forwarded-host": host, origin: `https://${host}` }), true);
  assert.equal(same({ host, origin: "https://evil.example" }), false);
  assert.equal(same({ host, origin: "null" }), false);
  assert.equal(same({ host }), false);
});

test("createLimiter allows max per window, per key", () => {
  const allow = createLimiter(2, 1000);
  assert.deepEqual([allow("a", 0), allow("a", 1), allow("a", 999)], [true, true, false]);
  assert.equal(allow("b", 999), true);
  assert.equal(allow("a", 1000), true);
});

test("createLimiter forgets the oldest key when it is full", () => {
  const allow = createLimiter(1, 1000, 2);
  allow("a", 0);
  allow("b", 1);
  allow("c", 2); // drops "a"
  assert.equal(allow("c", 3), false);
  assert.equal(allow("b", 3), false);
  assert.equal(allow("a", 3), true);
});
