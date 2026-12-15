
import ipydeck as pdk


def test_bitmap_layer():
    layer = pdk.Layer(
        "BitmapLayer",
        bounds=[-122.5190, 37.7045, -122.355, 37.829],
        image="https://raw.githubusercontent.com/visgl/deck.gl-data/master/website/sf-districts.png",
    )
    assert layer.serialize()["bounds"] == [-122.519, 37.7045, -122.355, 37.829]


def test_update_reads_current_layer_options():
    geo = pdk.GeoJsonLayer(filled=True)
    tiles = pdk.BitmapTileLayer(tile_size=256)
    deck = pdk.Deck(layers=[geo, tiles])
    geo.filled = False
    tiles.tile_size = 512
    deck.update()
    assert deck._layers[0]["filled"] is False
    assert deck._layers[1]["tileSize"] == 512
