"""Generate immutable unicode-range slices from licensed originals; never modify source bytes.

Korean pages use each family split by the page group that first renders a character in that face
(font-usage.json): `home` (everything /ko renders), `ascii` (the rest of ASCII), `pages`, `updates`, `legal`,
then `rest` so every public glyph stays available. English pages use "<Family> Latin", one slice
with ASCII and what the English pages render, so they never touch the Korean slices.
"""
from collections import Counter
from fnmatch import fnmatch
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path

from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
sources = root / "scripts/fonts/source"
directory = root / "public/fonts"
data = root / "src/components/fonts/data"
inputs = json.loads((data / "font-subset-inputs.json").read_text())
usage = json.loads((data / "font-usage.json").read_text())["pages"]

characters = set(range(32, 127))
korean_text = Counter()
english_text = Counter()
for pattern in inputs["patterns"]:
    for path in sorted(root.glob(pattern)):
        text = path.read_text()
        characters.update(ord(character) for character in text if character >= " ")
        (english_text if path.name.endswith(".en.md") else korean_text).update(text)


def is_hangul(codepoint):
    return (0x1100 <= codepoint <= 0x11FF or 0x3130 <= codepoint <= 0x318F
            or 0xAC00 <= codepoint <= 0xD7A3)


# Measured system fallbacks (Hangul syllable advance, average a-z advance in em).
# Apple SD Gothic Neo: macOS/iOS. Noto Sans CJK KR: Android.
KOREAN_FALLBACKS = [
    {
        "name": "Apple",
        "hangul": 0.865,
        "latin": 0.472,
        "locals": {
            400: ["Apple SD Gothic Neo Regular", "AppleSDGothicNeo-Regular"],
            600: ["Apple SD Gothic Neo SemiBold", "AppleSDGothicNeo-SemiBold"],
            700: ["Apple SD Gothic Neo Bold", "AppleSDGothicNeo-Bold"],
        },
    },
    {
        "name": "Noto",
        "hangul": 0.92,
        "latin": 0.494,
        "locals": {
            400: ["Noto Sans CJK KR Regular", "NotoSansCJKkr-Regular", "Noto Sans KR Regular"],
            600: ["Noto Sans CJK KR Bold", "NotoSansCJKkr-Bold", "Noto Sans KR Bold"],
            700: ["Noto Sans CJK KR Bold", "NotoSansCJKkr-Bold", "Noto Sans KR Bold"],
        },
    },
]
# Arial advances (2048 units per em) for English pages, like next/font's automatic fallback.
ARIAL_GLYPHS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 "
ARIAL = {
    400: {
        "locals": ["Arial", "ArialMT"],
        "advances": [1139, 1139, 1024, 1139, 1139, 569, 1139, 1139, 455, 455, 1024, 455, 1706,
                     1139, 1139, 1139, 1139, 682, 1024, 569, 1139, 1024, 1479, 1024, 1024, 1024,
                     1366, 1366, 1479, 1479, 1366, 1251, 1593, 1479, 569, 1024, 1366, 1139, 1706,
                     1479, 1593, 1366, 1593, 1479, 1366, 1251, 1479, 1366, 1933, 1366, 1366, 1251,
                     *[1139] * 10, 569],
    },
    700: {
        "locals": ["Arial Bold", "Arial-BoldMT"],
        "advances": [1139, 1251, 1139, 1251, 1139, 682, 1251, 1251, 569, 569, 1139, 569, 1821,
                     1251, 1251, 1251, 1251, 797, 1139, 682, 1251, 1139, 1593, 1139, 1139, 1024,
                     1479, 1479, 1479, 1479, 1366, 1251, 1593, 1479, 569, 1139, 1479, 1251, 1706,
                     1479, 1593, 1366, 1593, 1479, 1366, 1251, 1479, 1366, 1933, 1366, 1366, 1251,
                     *[1139] * 10, 569],
    },
}


def percent(value):
    return f"{value * 100:.2f}%"


def overrides(font, text, system_advance):
    """Scale the fallback to the web font's average advance and copy its vertical metrics."""
    cmap = font.getBestCmap()
    units = font["head"].unitsPerEm
    web = system = 0
    for character, count in text.items():
        codepoint = ord(character)
        advance = system_advance(character)
        if codepoint not in cmap or advance is None:
            continue
        web += count * font["hmtx"][cmap[codepoint]][0] / units
        system += count * advance
    size_adjust = web / system
    header = font["hhea"]
    return (f"size-adjust: {percent(size_adjust)}; "
            f"ascent-override: {percent(header.ascent / units / size_adjust)}; "
            f"descent-override: {percent(abs(header.descent) / units / size_adjust)}; "
            f"line-gap-override: {percent(header.lineGap / units / size_adjust)};")


def korean_advance(fallback):
    def advance(character):
        if is_hangul(ord(character)):
            return fallback["hangul"]
        return fallback["latin"] if character.isascii() and character.isalnum() else None
    return advance


def arial_advance(weight):
    table = dict(zip(ARIAL_GLYPHS, ARIAL[weight]["advances"]))
    return lambda character: table[character] / 2048 if character in table else None


def save_font(font, name):
    font.flavor = "woff2"
    buffer = BytesIO()
    font.save(buffer)
    content = buffer.getvalue()
    if len(content) > 300 * 1024:
        raise RuntimeError(f"{name} exceeds 300KiB; reduce the subset")
    filename = f"{name}-{sha256(content).hexdigest()[:12]}.woff2"
    destination = directory / filename
    if destination.exists() and destination.read_bytes() != content:
        raise RuntimeError(f"Immutable asset collision: {filename}")
    destination.write_bytes(content)
    return filename


def respace(font, family_name):
    """Gaegu draws small syllables on one fixed, wide advance. Fit each advance to its outline and
    enlarge the letters to match the x-height of the body font."""
    units = font["head"].unitsPerEm
    glyphs, table, metrics, cmap = (
        font.getGlyphSet(), font["glyf"], font["hmtx"], font.getBestCmap())
    side = int(units * 0.034)
    tight = {**{codepoint: 40 for codepoint in (0x2018, 0x2019, 0x201C, 0x201D, 0x2026)}, 0xB7: 60}
    for codepoint, glyph_name in cmap.items():
        hangul = 0xAC00 <= codepoint <= 0xD7A3 or 0x3131 <= codepoint <= 0x318E
        if not hangul and codepoint not in tight:
            continue
        pen = BoundsPen(glyphs)
        glyphs[glyph_name].draw(pen)
        if not pen.bounds:
            continue
        left, _, right, _ = pen.bounds
        bearing = side if hangul else tight[codepoint]
        advance = round(right - left + 2 * bearing)
        padding = max(0, int(units * 0.36) - advance) // 2 if hangul else 0
        shift = round(bearing + padding - left)
        glyph = table[glyph_name]
        if glyph.isComposite():
            for component in glyph.components:
                component.x += shift
        else:
            glyph.coordinates.translate((shift, 0))
        glyph.recalcBounds(table)
        metrics[glyph_name] = (advance + padding * 2, glyph.xMin)
    metrics[cmap[32]] = (int(units * 0.27), 0)
    font["head"].unitsPerEm = round(units / 1.13)
    ascent, descent = int(units * 0.86), int(units * 0.22)
    header, windows = font["hhea"], font["OS/2"]
    header.ascent, header.descent, header.lineGap = ascent, -descent, 0
    windows.sTypoAscender, windows.sTypoDescender, windows.sTypoLineGap = ascent, -descent, 0
    windows.usWinAscent, windows.usWinDescent = ascent, descent
    for record in font["name"].names:
        if record.nameID in (1, 3, 4, 16):
            record.string = family_name
        elif record.nameID == 6:
            record.string = family_name.replace(" ", "")
    return font


def load_face(family, face):
    font = TTFont(sources / face["source"], recalcTimestamp=False)
    return respace(font, family["family"]) if face.get("respace") else font


def subset_font(family, face, codepoints, name):
    font = load_face(family, face)
    font.recalcTimestamp = False
    options = subset.Options()
    options.recalc_timestamp = False
    # 큰 크기로만 쓰는 제목은 힌팅을 빼 용량을 줄인다(윤곽선은 그대로).
    options.hinting = family["hinting"]
    operation = subset.Subsetter(options=options)
    operation.populate(unicodes=codepoints)
    operation.subset(font)
    return save_font(font, name)


def used_weight(family, weight):
    """CSS font matching against the weights this family ships."""
    weights = sorted(face["weight"] for face in family["faces"])
    if weight in weights:
        return weight
    lighter = [value for value in weights if value < weight][::-1]
    heavier = [value for value in weights if value > weight]
    return (lighter + heavier if weight <= 500 else heavier + lighter)[0]


def rendered(family, weight, page_pattern):
    found = set()
    for route, faces in usage.items():
        if not fnmatch(route, page_pattern):
            continue
        for key, text in faces.items():
            name, value = key.rsplit("|", 1)
            if name == family["family"] and used_weight(family, int(value)) == weight:
                found.update(map(ord, text))
    return found


def unicode_range(codepoints):
    """Only consecutive members merge: any other codepoint in a range would download the slice."""
    ranges = []
    for codepoint in sorted(codepoints):
        if ranges and ranges[-1][1] == codepoint - 1:
            ranges[-1][1] = codepoint
        else:
            ranges.append([codepoint, codepoint])
    return ", ".join(f"U+{start:X}" if start == end else f"U+{start:X}-{end:X}"
                     for start, end in ranges)


faces = []
preloads = {}
manifest = {"text": "".join(map(chr, sorted(characters))), "faces": {}}


def declare(family_name, family, face, name, codepoints, entry, locale):
    weight = face["weight"]
    filename = subset_font(family, face, codepoints, f"{family['slug']}-{weight}-{name}")
    if family["preload"].get(locale) == name:
        preloads[locale] = filename
    entry["slices"][filename] = "".join(map(chr, sorted(codepoints)))
    faces.append(
        f'@font-face {{ font-family: "{family_name}"; '
        f'src: url(/fonts/{filename}) format("woff2"); font-weight: {weight}; '
        f'font-style: normal; font-display: {family["display"]}; '
        f'unicode-range: {unicode_range(codepoints)}; }}')


def manifest_entry(name, covered):
    entry = manifest["faces"][name] = {
        "missing": "".join(map(chr, sorted(characters - covered))), "slices": {}}
    return entry


for family in inputs["families"]:
    for face in family["faces"]:
        weight = face["weight"]
        source = load_face(family, face)
        available = characters & set(source.getBestCmap())

        # 한국어: /ko가 그리는 글자(라틴 포함)를 한 조각으로, 그 뒤 페이지 묶음 순서로 나눈다.
        entry = manifest_entry(f"{family['family']} {weight}", available)
        assigned = set()
        for group in inputs["slices"]:
            members = set()
            for pattern in group["pages"]:
                members |= rendered(family, weight, pattern)
            if group["name"] == "home":
                members |= {32}
            members = (members & available) - assigned
            if members:
                declare(family["family"], family, face, group["name"], members, entry, "ko")
                assigned |= members
            if group["name"] == "home":
                # 목록 번호(::marker)처럼 글자 노드가 아닌 문자도 있어 나머지 ASCII는 작은 조각으로 둔다.
                ascii_ = (set(range(32, 127)) & available) - assigned
                declare(family["family"], family, face, "ascii", ascii_, entry, "ko")
                assigned |= ascii_
        if available - assigned:
            declare(family["family"], family, face, "rest", available - assigned, entry, "ko")

        # 영어: ASCII와 영어 페이지가 그리는 글자만 담은 "<글꼴> Latin" 한 조각.
        latin = (set(range(32, 127)) | rendered(family, weight, "/en*")) & available
        latin_entry = manifest_entry(f"{family['family']} Latin {weight}", latin)
        declare(f"{family['family']} Latin", family, face, "latin", latin, latin_entry, "en")
        for fallback in KOREAN_FALLBACKS:
            locals_ = ", ".join(f'local("{local}")' for local in fallback["locals"][weight])
            faces.append(
                f'@font-face {{ font-family: "{family["family"]} Fallback {fallback["name"]}"; '
                f'src: {locals_}; font-weight: {weight}; font-style: normal; '
                f'{overrides(source, korean_text, korean_advance(fallback))} }}')
        arial = 400 if weight < 600 else 700
        locals_ = ", ".join(f'local("{local}")' for local in ARIAL[arial]["locals"])
        faces.append(
            f'@font-face {{ font-family: "{family["family"]} Fallback Arial"; '
            f'src: {locals_}; font-weight: {weight}; font-style: normal; '
            f'{overrides(source, english_text, arial_advance(arial))} }}')

(root / "src/components/fonts/web-fonts.css").write_text(
    "/* Generated by scripts/generate-fonts.py from licensed OFL fonts. "
    "See public/fonts/README.md. */\n" + "\n".join(faces) + "\n")
(root / "src/components/fonts/font-assets.ts").write_text(
    "// Generated by scripts/generate-fonts.py. Edit font-subset-inputs.json instead.\n"
    f"export const koreanDisplayFont = '/fonts/{preloads['ko']}';\n"
    f"export const englishDisplayFont = '/fonts/{preloads['en']}';\n")
(data / "font-subset-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")

# ImageResponse(next/og) reads neither WOFF2 nor every GSUB lookup.
for family in inputs["families"]:
    for face in family["faces"]:
        if "ogFile" in face:
            font = load_face(family, face)
            if "GSUB" in font:
                del font["GSUB"]
            font.flavor = "woff"
            font.save(root / "assets/og" / face["ogFile"])

files = sum(len(entry["slices"]) for entry in manifest["faces"].values())
print(f"web-fonts.css: {len(faces)} faces; {files} files; preload {preloads}")
