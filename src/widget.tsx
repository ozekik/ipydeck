import React, { useEffect, useState } from "react";

import { createRender, useModelState } from "@anywidget/react";

import Map, { AttributionControl } from "react-map-gl/maplibre";

import { BASEMAP } from "@deck.gl/carto";
import { DeckGL } from "@deck.gl/react";

import root from "react-shadow";

import { deserializeLayers, type SerializedLayer } from "./layers/deserialize";
import { formatTooltip, type TooltipTemplate } from "./utils";

import maplibreCss from "maplibre-gl/dist/maplibre-gl.css";

declare const __WORKER_SOURCE__: string;

import { setWorkerUrl } from "maplibre-gl";
const blob = new Blob([__WORKER_SOURCE__], { type: "text/javascript" });
const workerUrl = URL.createObjectURL(blob);
setWorkerUrl(workerUrl);

const INITIAL_VIEW_STATE = {
  longitude: 0,
  latitude: 0,
  zoom: 1,
};

function MapWidget() {
  const [initialViewState] = useModelState<any>("_initial_view_state");
  const [_layers] = useModelState<SerializedLayer[]>("_layers");
  const [width] = useModelState<number | string>("width");
  const [height] = useModelState<number | string>("height");
  const [map_style] = useModelState<string>("map_style");
  const [tooltip] = useModelState<
    TooltipTemplate | null | undefined
  >("_tooltip");

  const [layers, updateLayers] = useState<any[]>([]);

  const [_click, setClick] = useModelState<any>("click");

  useEffect(() => {
    updateLayers(deserializeLayers(_layers, setClick));
  }, [_layers, setClick]);

  return (
    <root.div
      style={{
        width: Number.isFinite(width) ? `${width}px` : width,
        height: Number.isFinite(height) ? `${height}px` : height,
        position: "relative",
      }}
    >
      <DeckGL
        initialViewState={
          ["longitude", "latitude", "zoom"].every((key) =>
            Object.keys(initialViewState).includes(key),
          )
            ? initialViewState
            : INITIAL_VIEW_STATE
        }
        getCursor={() => "default"} // TODO: Make this configurable
        controller={true}
        layers={layers}
        style={{ width: "100%", height: "100%" }}
        getTooltip={({ object }) => formatTooltip(tooltip, object)}
      >
        <Map
          reuseMaps
          mapStyle={map_style || BASEMAP.POSITRON}
          attributionControl={false}
        >
          <AttributionControl compact={true} />
        </Map>
      </DeckGL>
      <style>{maplibreCss}</style>
    </root.div>
  );
}

// AFM: https://anywidget.dev/en/afm/
export default {
  // initialize({ model }) {
  //   // Set up shared state or event handlers.
  //   return () => {
  //     // Optional: Called when the widget is destroyed.
  //   };
  // },
  render: createRender(MapWidget),
};
