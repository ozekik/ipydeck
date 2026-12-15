from __future__ import annotations

from dataclasses import KW_ONLY, dataclass

from .base import Layer


@dataclass
class BitmapTileLayer(Layer):
    type: str = "BitmapTileLayer"
    _: KW_ONLY
    tile_size: int = 256
    max_zoom: int | None = None
    min_zoom: int = 0
