from dataclasses import KW_ONLY, dataclass
from typing import Any

from .base import Layer


@dataclass
class GeoJsonLayer(Layer):
    type: str = "GeoJsonLayer"
    _: KW_ONLY
    point_type: str | None = None
    auto_highlight: bool | None = None
    filled: bool | None = None
    get_fill_color: list[float] | str | None = None
    stroked: bool | None = None
    get_line_color: list[float] | None = None
    get_line_width: float | None = None
    line_width_units: str | None = None
    line_width_scale: float | None = None
    line_width_min_pixels: float | None = None
    line_width_max_pixels: float | None = None
    line_joint_rounded: bool | None = None
    line_miter_limit: float | None = None
    line_cap_rounded: bool | None = None
    line_billboard: bool | None = None
    extruded: bool | None = None
    wireframe: bool | None = None
    _full3d: bool | None = None
    get_elevation: float | str | None = None
    elevation_scale: float | None = None
    material: Any | None = None
