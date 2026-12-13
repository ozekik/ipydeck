import { _convertFunctions as convertFunctions } from "@deck.gl/json";
import {
  type Layer,
  type PickingInfo,
  ArcLayer,
  BitmapLayer,
  ColumnLayer,
  ContourLayer,
  GeoJsonLayer,
  GeohashLayer,
  GridCellLayer,
  GridLayer,
  H3ClusterLayer,
  H3HexagonLayer,
  HeatmapLayer,
  HexagonLayer,
  IconLayer,
  // _WMSLayer as WMSLayer,
  LineLayer,
  MVTLayer,
  PathLayer,
  PointCloudLayer,
  PolygonLayer,
  QuadkeyLayer,
  S2Layer,
  ScatterplotLayer,
  ScreenGridLayer,
  SimpleMeshLayer,
  SolidPolygonLayer,
  TerrainLayer,
  TextLayer,
  Tile3DLayer,
  TileLayer,
  TripsLayer,
} from "deck.gl";

import BitmapTileLayer from "./BitmapTileLayer.ts";

const LAYER_TYPES: Record<string, new (props: any) => Layer> = {
  ArcLayer,
  BitmapLayer,
  BitmapTileLayer,
  ColumnLayer,
  ContourLayer,
  GeoJsonLayer,
  GridCellLayer,
  GridLayer,
  H3ClusterLayer,
  H3HexagonLayer,
  HeatmapLayer,
  HexagonLayer,
  IconLayer,
  LineLayer,
  MVTLayer,
  PathLayer,
  PointCloudLayer,
  PolygonLayer,
  GeohashLayer,
  QuadkeyLayer,
  S2Layer,
  ScatterplotLayer,
  ScreenGridLayer,
  SimpleMeshLayer,
  SolidPolygonLayer,
  TerrainLayer,
  TextLayer,
  TileLayer,
  Tile3DLayer,
  TripsLayer,
};

export type SerializedLayer = Record<string, unknown> & { type: string };

export function deserializeLayers(
  serialized: SerializedLayer[],
  onClick: (object: unknown) => void,
): Layer[] {
  const layers: Layer[] = [];
  for (const { type, ...values } of serialized) {
    if (!Object.prototype.hasOwnProperty.call(LAYER_TYPES, type)) {
      console.warn(`ipydeck: unsupported layer type "${type}"; skipping it`);
      continue;
    }

    const args = Object.fromEntries(
      Object.entries(values).filter(([, value]) => value !== null),
    );
    const props = convertFunctions(args, { configuration: {} } as any);
    if (props.onClick === true) {
      props.onClick = ({ object }: PickingInfo) => onClick(object);
    }
    layers.push(new LAYER_TYPES[type](props));
  }
  return layers;
}
