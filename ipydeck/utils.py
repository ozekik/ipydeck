# https://github.com/visgl/deck.gl/blob/master/bindings/pydeck/pydeck/data_utils/type_checking.py (MIT)


def is_pandas_df(obj):
    """Check if an object is a Pandas DataFrame

    Returns
    -------
    bool
        Returns True if object is a Pandas DataFrame and False otherwise
    """
    return (
        obj.__class__.__module__ == "pandas.core.frame"
        and bool(obj.to_records)
        and bool(obj.to_dict)
    )


def is_geopandas_df(obj):
    """Check if an object is a GeoPandas DataFrame

    Returns
    -------
    bool
        Returns True if object is a GeoPandas DataFrame and False otherwise
    """
    return obj.__class__.__module__ == "geopandas.geodataframe" and callable(obj.to_json)


def to_camel(key: str) -> str:
    if key.startswith("_"):
        return key
    first, *rest = key.split("_")
    return first + "".join(part[:1].upper() + part[1:] for part in rest)


def has_geo_interface(obj):
    return hasattr(obj, "__geo_interface__")


def records_from_geo_interface(data):
    """Flatten features without modifying the source properties."""
    geo = getattr(data, "__geo_interface__", data)
    match geo.get("type"):
        case "FeatureCollection":
            features = geo["features"]
        case "Feature":
            features = [geo]
        case _:
            return [{"geometry": geo}]
    return [
        {**(feature.get("properties") or {}), "geometry": feature.get("geometry")}
        for feature in features
    ]
