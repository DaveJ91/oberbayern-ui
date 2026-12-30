import test from "node:test";
import assert from "node:assert/strict";
import {
  OBERBAYERN_COLORS,
  OBERBAYERN_SCENES,
  OBERBAYERN_TYPOGRAPHY,
} from "./tokens";

test("OberbayernUI exports complete mineral & parchment color tokens", () => {
  assert.ok(OBERBAYERN_COLORS.length >= 10);
  const ids = new Set(OBERBAYERN_COLORS.map((c) => c.id));
  for (const required of [
    "navy",
    "cobalt",
    "spruce",
    "gold",
    "crimson",
    "paper",
    "linen",
  ]) {
    assert.ok(ids.has(required), `Missing color token: ${required}`);
  }
  for (const c of OBERBAYERN_COLORS) {
    assert.match(c.hex, /^#[0-9A-F]{6}$/i);
    assert.ok(c.cssVar.startsWith("--ob-"));
  }
});

test("OberbayernUI bundles 7 distinct feathered countryside scenes", () => {
  assert.equal(OBERBAYERN_SCENES.length, 7);
  const ids = new Set(OBERBAYERN_SCENES.map((s) => s.id));
  assert.equal(ids.size, 7);
  for (const s of OBERBAYERN_SCENES) {
    assert.ok(s.src.endsWith(".webp"));
    assert.ok(s.labelDe.length > 0 && s.labelEn.length > 0);
  }
});

test("OberbayernUI typography defines Fraunces serif and Roboto Mono", () => {
  assert.equal(OBERBAYERN_TYPOGRAPHY.serif.family, "Fraunces");
  assert.equal(OBERBAYERN_TYPOGRAPHY.mono.family, "Roboto Mono");
});
