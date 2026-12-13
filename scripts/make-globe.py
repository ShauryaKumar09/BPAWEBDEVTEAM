"""Builds js/globe-data.js, the imagery and state lines for the 3D globe (js/src/three/globe.js).

The pictures are stored as text inside a script because browsers won't let WebGL read image files on a page opened
from disk, and the site has to work offline.

Run:  python3 scripts/make-globe.py EARTH.jpg STATES_FOLDER
  EARTH.jpg      NASA Blue Marble Next Generation, July 2004, 21600 x 10800 (world.topo.bathy.200407.3x21600x10800.jpg)
  STATES_FOLDER  Natural Earth 1:50m state boundary lines (ne_50m_admin_1_states_provinces_lines.shp and .dbf)
"""
import base64, io, json, struct, sys
from pathlib import Path
from PIL import Image, ImageEnhance

Image.MAX_IMAGE_PIXELS = None
earth_file, states = sys.argv[1], Path(sys.argv[2]) / "ne_50m_admin_1_states_provinces_lines"
earth = Image.open(earth_file).convert("RGB")
PER_DEGREE = earth.width / 360
US = {"west": -130, "east": -62, "south": 22, "north": 56}  # the sharp patch over the United States


def encode(image, size, quality):
    image = image.resize(size, Image.LANCZOS)
    image = ImageEnhance.Brightness(image).enhance(1.22)
    image = ImageEnhance.Color(image).enhance(1.08)
    out = io.BytesIO()
    image.save(out, "WEBP", quality=quality, method=6)
    return "data:image/webp;base64," + base64.b64encode(out.getvalue()).decode()


def us_lines():
    """Reads the line shapes whose country is the United States, as rounded [lon, lat, lon, lat, ...] lists."""
    dbf = states.with_suffix(".dbf").read_bytes()
    count, header, width = struct.unpack("<IHH", dbf[4:12])
    fields, at, offset = {}, 32, 1
    while dbf[at] != 0x0D:
        name = dbf[at : at + 11].split(b"\0")[0].decode().upper()
        fields[name] = (offset, dbf[at + 16])
        offset += dbf[at + 16]
        at += 32
    start, size = fields["ADM0_A3"]
    country = [dbf[header + i * width + start :][:size].decode().strip() for i in range(count)]

    shp, at, record, lines = states.with_suffix(".shp").read_bytes(), 100, 0, []
    while at < len(shp):
        length = struct.unpack(">I", shp[at + 4 : at + 8])[0] * 2
        body = shp[at + 8 : at + 8 + length]
        if struct.unpack("<I", body[:4])[0] == 3 and country[record] == "USA":
            parts, points = struct.unpack("<II", body[36:44])
            starts = [*struct.unpack(f"<{parts}I", body[44 : 44 + 4 * parts]), points]
            xy = struct.unpack(f"<{points * 2}d", body[44 + 4 * parts : 44 + 4 * parts + 16 * points])
            for a, b in zip(starts, starts[1:]):
                lines.append([round(v, 2) for v in xy[a * 2 : b * 2]])
        at += 8 + length
        record += 1
    lines.append([-123.1, 49, -95.15, 49])  # the straight part of the border with Canada
    return lines


crop = earth.crop((
    round((US["west"] + 180) * PER_DEGREE), round((90 - US["north"]) * PER_DEGREE),
    round((US["east"] + 180) * PER_DEGREE), round((90 - US["south"]) * PER_DEGREE),
))
data = {"bounds": US, "world": encode(earth, (4096, 2048), 72), "us": encode(crop, (4096, 2048), 80), "lines": us_lines()}
Path("js/globe-data.js").write_text(
    "/* Imagery: NASA Blue Marble Next Generation. State lines: Natural Earth. Built by scripts/make-globe.py. */\n"
    "window.MARLOWBY_GLOBE=" + json.dumps(data, separators=(",", ":")) + ";\n"
)
print({k: len(v) if isinstance(v, (str, list)) else v for k, v in data.items()})
