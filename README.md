# ipydeck

[![PyPI](https://img.shields.io/pypi/v/ipydeck.svg)](https://pypi.org/project/ipydeck/)
[![PyPI downloads](https://img.shields.io/pypi/dm/ipydeck.svg)](https://pypistats.org/packages/ipydeck)
[![CI](https://github.com/ozekik/ipydeck/actions/workflows/ci.yml/badge.svg)](https://github.com/ozekik/ipydeck/actions/workflows/ci.yml)

[`ipydeck`](https://github.com/ozekik/ipydeck) is yet another Jupyter widget for [deck.gl](https://deck.gl/), built on [anywidget](https://github.com/manzt/anywidget/).

## Features

- Supports wider range of deck.gl layers
    - Including additional `BitmapTileLayer`
- Supports updating layers
- Supports [marimo](https://marimo.io/)

## Installation

```sh
# with pip
pip install ipydeck
# with uv
uv add ipydeck
```

To build the documentation locally, run `pnpm install --frozen-lockfile` and `pnpm run build` to prepare the widget.
Then run `uv run --group docs task docs-build` to generate `_build/html/`
or `uv run --group docs task docs-watch` for a live preview.

## Usage

From <https://deck.gl/playground>:

```py
from ipydeck import Deck, Layer, ViewState

layers = [
    Layer(
        type="GeoJsonLayer",
        data="https://raw.githubusercontent.com/visgl/deck.gl-data/master/examples/geojson/vancouver-blocks.json",
        opacity=0.8,
        stroked=False,
        filled=True,
        extruded=True,
        wireframe=True,
        elevation_scale=0.1,
        get_elevation="@@=properties.valuePerSqm",
        get_fill_color=[199, 233, 180],
        get_line_color=[255, 255, 255],
    )
]

view_state = ViewState(
    latitude=49.254, longitude=-123.13, zoom=11, max_zoom=16, pitch=45, bearing=0
)

deck = Deck(
    layers=layers,
    initial_view_state=view_state,
    map_style="light",
)

deck
``````

![screenshot](https://raw.githubusercontent.com/ozekik/ipydeck/master/assets/screenshot.png)

## Alternatives

- [pydeck](https://deckgl.readthedocs.io/)
- [lonboard](https://github.com/developmentseed/lonboard/)

## License

MIT
