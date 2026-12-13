# Explainer Motion Graphics

A reusable skill for building narrated explainer motion graphics
(Remotion) that ship without endless revision rounds.

Distilled from building one explainer through eleven versions. The
lesson: revisions come from spec decisions made after rendering, not
from bad drawing. Lock the spec first, approve style frames once, QA in
motion, and the full render is a formality.

## What's inside

- `SKILL.md` — the system: locked visual spec (three-tone high-fidelity
  objects, consistent light, material detail), pipeline with one
  approval point, animation standards, transition taxonomy, animated QA.
- `templates/shared.tsx` — SVG component library: Person (poses,
  `arm="none"` for overlay arms), Police, Crown, Banner, Arrow, Check,
  Cross, Ground, shade/tint helpers. Deterministic character identity.
- `templates/object-sheet.md` — list every object, its identifying
  details, and why each detail exists, before drawing scenes.
- `templates/qa-checklist.md` — stills, motion, captions, numbers.
- `scripts/qa_contact_sheet.py` — per-scene frames + color/grayscale
  contact sheets from a rendered video.
- `scripts/motion_qa.py` — frame-difference sampling; near-static steps
  target 0%.

## Core rules

1. Fidelity from frame one; never flat icons "to upgrade later".
2. No illustration box; stage fills 65-75% of the frame; figures large.
3. Bottom text is closed captions from the VO script, never summaries.
4. Object sheet before scenes; every detail explainable or deleted.
5. Style frames at final fidelity are the single approval point.
6. QA in motion: exactly two arms per figure, no ghost crossfades,
   pivot continuity, caption/illustration same beat.
7. Heavy renders on CI shards; poll by commit SHA, not "latest run".

## License

MIT. Use it, fork it, ship explainers with it.
