from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "deliverables" / "padi-capital-group-blueprint.zip"

files = [ROOT / "README.md"]
files.extend(sorted((ROOT / "docs").glob("*.md")))
files.extend(sorted((ROOT / "deliverables" / "templates").glob("*")))

with ZipFile(OUTPUT, "w", ZIP_DEFLATED) as archive:
    for path in files:
        if path.is_file():
            archive.write(path, path.relative_to(ROOT))

print(f"Created {OUTPUT} with {len(files)} files ({OUTPUT.stat().st_size:,} bytes)")
