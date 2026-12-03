#!/usr/bin/env python3
"""Collect category entries via the MediaWiki Action API and export JSON."""

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import tempfile
import sys
from urllib.parse import urlencode
from urllib.request import Request, urlopen


def collect(template):
    query = urlencode({
        "action": "query", "format": "json", "formatversion": 2,
        "redirects": 1, "prop": "info|extracts", "inprop": "url",
        "exintro": 1, "explaintext": 1, "titles": "|".join(template["wikipedia"]),
    })
    request = Request(
        f"https://en.wikipedia.org/w/api.php?{query}",
        headers={"User-Agent": "CollecTrack/0.1 (educational catalogue prototype)"},
    )
    with urlopen(request, timeout=20) as response:
        pages = json.load(response)["query"]["pages"]
    timestamp = datetime.now(timezone.utc).isoformat()
    entries = {}
    for page in pages:
        if page.get("missing") or "pageid" not in page:
            continue
        key = f"enwiki:{page['pageid']}"
        entries[key] = {
            "id": key,
            "nom": " ".join(page["title"].split()),
            "histoire": " ".join(page.get("extract", "").split()),
            "source": page["fullurl"],
            "licenceTexte": "CC BY-SA 4.0",
            "specifications": {},
            "photos": [],
            "documentation": [],
            "cotes": [],
        }
    if not entries:
        raise ValueError(f"Aucune page trouvée pour {template['categorie']}.")
    return {"categorie": template["id"], "collecte": timestamp, "objets": list(entries.values())}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("templates", nargs="+", type=Path)
    parser.add_argument("--out", type=Path, default=Path("app/assets/catalogues"))
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    failed = False
    for template_path in args.templates:
        try:
            template = json.loads(template_path.read_text(encoding="utf-8"))
            result = collect(template)
            target = args.out / f"{template_path.stem}.json"
            with tempfile.NamedTemporaryFile(
                dir=args.out, mode="w", encoding="utf-8", delete=False
            ) as output:
                temporary = Path(output.name)
                json.dump(result, output, ensure_ascii=False, indent=2)
                output.write("\n")
            temporary.replace(target)
            print(f"{target} : {len(result['objets'])} objets")
        except (OSError, ValueError, KeyError) as error:
            failed = True
            print(f"{template_path} : {error}", file=sys.stderr)
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
