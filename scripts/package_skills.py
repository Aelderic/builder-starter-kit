"""Build standalone skill ZIPs. Run with --check to verify the files without writing."""

import argparse
import io
import os
from pathlib import Path
from shutil import ignore_patterns
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
ARCHIVES = ROOT / "skill-zips"
LOCAL_FILES = ignore_patterns(".*", "__pycache__", "*.pyc", "node_modules", "dist", "build",
                              "*.pem", "*.key", "Thumbs.db", "*~")


def sync(path, content, check):
    if path.is_file() and path.read_bytes() == content:
        return True
    if check:
        print(f"Out of date: {path.relative_to(ROOT)}")
        return False
    path.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=path.parent) as directory:
        temp = Path(directory) / path.name
        temp.write_bytes(content)
        temp.replace(path)
    return True


def archive(folder):
    files = []
    for directory, subdirs, names in os.walk(folder):
        ignored = LOCAL_FILES(directory, subdirs + names)
        subdirs[:] = [d for d in subdirs if d not in ignored]
        for name in subdirs + [n for n in names if n not in ignored]:
            path = Path(directory) / name
            if path.is_symlink():
                raise SystemExit(f"Include a distributable file instead of a symlink: {path}")
            if path.is_file():
                files.append(path)

    buffer = io.BytesIO()
    with ZipFile(buffer, "w") as bundle:
        for path in sorted(files):
            # A fixed timestamp and stored entries make the ZIP reproducible across systems.
            entry = ZipInfo(path.relative_to(SKILLS).as_posix(), (1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            data = path.read_bytes()
            if path.suffix == ".md" or path.name == "LICENSE":
                data = data.replace(b"\r\n", b"\n")
            bundle.writestr(entry, data)
    return buffer.getvalue()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    check = parser.parse_args().check
    folders = sorted(path.parent for path in SKILLS.glob("*/SKILL.md"))
    if not folders:
        raise SystemExit("No skills found.")

    current = []
    license_text = (ROOT / "LICENSE").read_bytes()
    for folder in folders:
        current.append(sync(folder / "LICENSE", license_text, check))
    assets = SKILLS / "idea-to-spec" / "assets"
    for template in ("01-idea/IDEA.md", "02-spec/SPEC.md"):
        source = ROOT / template
        current.append(sync(assets / f"{source.stem}.template.md", source.read_bytes(), check))

    for folder in folders:
        current.append(sync(ARCHIVES / f"{folder.name}.zip", archive(folder), check))

    obsolete = {p.stem for p in ARCHIVES.glob("*.zip")} - {p.name for p in folders}
    if obsolete:
        raise SystemExit(f"Archives without a skill folder: {', '.join(sorted(obsolete))}")
    if not all(current):
        raise SystemExit("Rebuild with python3 scripts/package_skills.py")
    print(f"{len(folders)} skill packages match their sources and license.")


if __name__ == "__main__":
    main()
