import assert from "node:assert/strict";
import { test } from "node:test";

import { formatTooltip } from "../src/utils.ts";

const feature = { properties: { name: "A < B & C", buildingId: "bldg-1" } };

test("plain-text tooltip stays plain text after interpolation", () => {
  assert.deepEqual(formatTooltip({ text: "{name}" }, { object: feature }), {
    text: "A < B & C",
    style: undefined,
  });
});

test("explicit HTML tooltip has priority and supports expression interpolation", () => {
  assert.equal(
    formatTooltip({ html: "<b>${name ? name : buildingId}</b>", text: "fallback" }, { object: feature }).html,
    "<b>A &lt; B &amp; C</b>",
  );
  assert.equal(
    formatTooltip(
      { html: "<b>${name ? name : buildingId}</b>" },
      { object: { properties: { name: null, buildingId: "bldg-1" } } },
    ).html,
    "<b>bldg-1</b>",
  );
});

test("no tooltip is returned without a pick or a template", () => {
  assert.equal(formatTooltip({ text: "label" }, { object: null }), null);
  assert.equal(formatTooltip({}, { object: feature }), null);
});

test("look up own fields once, including reserved words and nested paths", () => {
  const object = { class: "{name}", properties: { name: "A" }, n: 0 };
  assert.equal(
    formatTooltip({ text: "{class} {properties.name} {n} {toString}" }, { object }).text,
    "{name} A 0 ",
  );
});

test("JavaScript expressions are enabled by default and can include nested braces", () => {
  const object = { class: "A", "item-count": 3 };
  const text = "{class} ${[item_count].map(x => ({v: x * 2}))[0].v}";
  assert.equal(formatTooltip({ text }, { object }).text, "A 6");
});

test("allow_js false only substitutes fields and never runs expressions", () => {
  let calls = 0;
  const object = { name: "A", run: () => ++calls };
  const text = "{name} ${name} ${run()}";
  assert.equal(formatTooltip({ text, allow_js: false }, { object }).text, "A A ");
  assert.equal(calls, 0);
  assert.equal(formatTooltip({ text, allow_js: true }, { object }).text, "A A 1");
});

test("bitmap picks work without an object", () => {
  assert.equal(
    formatTooltip({ text: "Pixel: {bitmap.pixel}" }, { bitmap: { pixel: [3, 4] } }).text,
    "Pixel: 3,4",
  );
});
