import assert from "node:assert/strict";
import { test } from "node:test";

import { deserializeLayers } from "../src/layers/deserialize.ts";

test("supported layers survive an unsupported type in the same update", (t) => {
  t.mock.method(console, "warn", () => {});
  const layers = deserializeLayers(
    [
      { type: "ScatterplotLayer", id: "first", visible: false },
      { type: "UnsupportedLayer", id: "unsupported" },
      { type: "GeoJsonLayer", id: "last", opacity: 0, pickable: null },
    ],
    () => {},
  );
  assert.deepEqual(layers.map((layer) => layer.id), ["first", "last"]);
  assert.equal(layers[0].props.visible, false);
  assert.equal(layers[1].props.opacity, 0);
  assert.equal(layers[1].props.pickable, false);
  assert.match(console.warn.mock.calls[0].arguments[0], /UnsupportedLayer/);
});

test("click-enabled layers send the picked object to the widget", () => {
  const point = { position: [0, 0] };
  const clicks = [];
  const [layer] = deserializeLayers(
    [{ type: "ScatterplotLayer", id: "point", data: [point], onClick: true }],
    (object) => clicks.push(object),
  );
  layer.onClick({ object: point });
  assert.deepEqual(clicks, [point]);
});
