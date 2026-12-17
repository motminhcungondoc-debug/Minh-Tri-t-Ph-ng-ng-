#!/usr/bin/env python3
"""Build compact, local Hanazono subsets for the exact Hán/Nôm characters in project data."""

import argparse
import json
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.subset import Options, Subsetter


def load_chars(path: Path) -> set[int]:
    data = json.loads(path.read_text(encoding="utf-8"))
    entries = data.get("entries", [])
    chars = {
        ord(char)
        for entry in entries
        for char in str(entry.get("char", ""))
    }
    if not chars:
        raise SystemExit(f"No character entries found in {path}")
    return chars


def subset_font(source: Path, output: Path, wanted: set[int]) -> set[int]:
    font = TTFont(str(source))
    cmap = set()
    for table in font["cmap"].tables:
        if table.isUnicode():
            cmap.update(table.cmap.keys())
    selected = wanted & cmap
    if not selected:
        raise SystemExit(f"No requested characters are covered by {source.name}")

    options = Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.name_legacy = True
    options.name_languages = ["*"]
    subsetter = Subsetter(options=options)
    subsetter.populate(unicodes=selected)
    subsetter.subset(font)
    font.flavor = "woff2"
    output.parent.mkdir(parents=True, exist_ok=True)
    font.save(str(output))

    check = TTFont(str(output))
    built = set()
    for table in check["cmap"].tables:
        if table.isUnicode():
            built.update(table.cmap.keys())
    missing = selected - built
    if missing:
        raise SystemExit(f"Subset lost codepoints: {', '.join(f'U+{cp:04X}' for cp in sorted(missing))}")
    return selected


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--font-a", type=Path, required=True)
    parser.add_argument("--font-b", type=Path, required=True)
    parser.add_argument("--han-data", type=Path, required=True)
    parser.add_argument("--nom-data", type=Path, required=True)
    parser.add_argument("--output-dir", type=Path, required=True)
    args = parser.parse_args()

    wanted = load_chars(args.han_data) | load_chars(args.nom_data)
    covered_a = subset_font(args.font_a, args.output_dir / "HanaMinA-ProjectSubset.woff2", wanted)
    covered_b = subset_font(args.font_b, args.output_dir / "HanaMinB-ProjectSubset.woff2", wanted)
    missing = wanted - covered_a - covered_b
    if missing:
        raise SystemExit(f"Hanazono font set does not cover: {', '.join(f'U+{cp:04X}' for cp in sorted(missing))}")

    report = {
        "source": "Hanazono Mincho (HanaMinA + HanaMinB)",
        "license": "SIL Open Font License 1.1",
        "characters": len(wanted),
        "covered_by_hanamina": len(covered_a),
        "covered_by_hanaminb": len(covered_b),
        "codepoints": [f"U+{cp:04X}" for cp in sorted(wanted)],
    }
    (args.output_dir / "font-coverage.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(json.dumps(report, ensure_ascii=False))


if __name__ == "__main__":
    main()
