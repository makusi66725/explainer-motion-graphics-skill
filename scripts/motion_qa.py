#!/usr/bin/env python3
"""Motion quantity QA: mean absolute frame difference every 0.5s.

Usage: motion_qa.py VIDEO
Targets: near-static steps (<0.5) ~0%, longest near-static run <= ~1s.
A piece that is half static holds is a slideshow with narration.
Requires ffmpeg and Pillow.
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image


def main() -> None:
    video = sys.argv[1]
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", video,
             "-vf", "fps=2,scale=180:320", f"{tmp}/f%05d.png"],
            check=True,
        )
        files = sorted(Path(tmp).glob("f*.png"))
        diffs = []
        prev = None
        for f in files:
            img = list(Image.open(f).convert("L").getdata())
            if prev is not None:
                diffs.append(sum(abs(a - b) for a, b in zip(img, prev)) / len(img))
            prev = img

    if not diffs:
        sys.exit("no frames")
    diffs_sorted = sorted(diffs)
    median = diffs_sorted[len(diffs) // 2]
    near_static = [d for d in diffs if d < 0.5]
    longest = run = 0
    for d in diffs:
        run = run + 1 if d < 0.5 else 0
        longest = max(longest, run)
    print(f"steps={len(diffs)} median={median:.2f} mean={sum(diffs)/len(diffs):.2f} "
          f"max={max(diffs):.2f}")
    print(f"near-static (<0.5): {len(near_static)/len(diffs)*100:.0f}%  "
          f"longest near-static run: {longest * 0.5:.1f}s")
    print("PASS" if len(near_static) / len(diffs) < 0.05 and longest <= 2 else "REVIEW")


if __name__ == "__main__":
    main()
