#!/usr/bin/env python3
"""Contact sheets from a rendered explainer video.

Usage: qa_contact_sheet.py VIDEO OUTDIR DURATIONS_CSV [FRACTION]
DURATIONS_CSV: per-scene durations in seconds, comma separated.
Extracts one frame per scene at FRACTION (default 0.55) of the scene,
plus color and grayscale sheets of 10 frames each.
Requires ffmpeg and Pillow.
"""
import subprocess
import sys
from pathlib import Path

from PIL import Image


def main() -> None:
    video, outdir = sys.argv[1], Path(sys.argv[2])
    durations = [float(d) for d in sys.argv[3].split(",")]
    fraction = float(sys.argv[4]) if len(sys.argv) > 4 else 0.55
    outdir.mkdir(parents=True, exist_ok=True)

    starts, t = [], 0.0
    for d in durations:
        starts.append(t)
        t += d

    frames = []
    for i, (start, dur) in enumerate(zip(starts, durations)):
        out = outdir / f"scene-{i:02d}.jpg"
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-ss", str(start + dur * fraction),
             "-i", video, "-frames:v", "1", "-vf", "scale=240:427", str(out)],
            check=True,
        )
        frames.append(out)

    for sheet_idx in range(0, len(frames), 10):
        batch = frames[sheet_idx:sheet_idx + 10]
        for suffix, convert in [("", None), ("-gray", "L")]:
            sheet = Image.new("RGB", (5 * 244 + 4, 2 * 431 + 4), (15, 15, 15))
            for i, f in enumerate(batch):
                img = Image.open(f)
                if convert:
                    img = img.convert(convert).convert("RGB")
                sheet.paste(img, (4 + (i % 5) * 244, 4 + (i // 5) * 431))
            name = outdir / f"sheet-{sheet_idx // 10 + 1}{suffix}.jpg"
            sheet.save(name, quality=88)
            print(name)


if __name__ == "__main__":
    main()
