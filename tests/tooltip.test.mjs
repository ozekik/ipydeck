import assert from "node:assert/strict";
import { test } from "node:test";

import { formatTooltip } from "../src/utils.ts";

const feature = { properties: { name: "A < B & C", buildingId: "bldg-1" } };

test("plain-text tooltip stays plain text after interpolation", () => {
  assert.deepEqual(formatTooltip({ text: "{name}" }, feature), {
    text: "A < B & C",
    style: undefined,
  });
});

test("explicit HTML tooltip has priority and supports expression interpolation", () => {
  assert.equal(
    formatTooltip({ html: "<b>${name ? name : buildingId}</b>", text: "fallback" }, feature).html,
    "<b>A < B & C</b>",
  );
  assert.equal(
    formatTooltip(
      { html: "<b>${name ? name : buildingId}</b>" },
      { properties: { name: null, buildingId: "bldg-1" } },
    ).html,
    "<b>bldg-1</b>",
  );
});

test("no tooltip is returned without a pick or a template", () => {
  assert.equal(formatTooltip({ text: "label" }, null), null);
  assert.equal(formatTooltip({}, feature), null);
});
