---
name: explainer-motion-graphics
description: Build narrated explainer motion graphics (Remotion, vertical or landscape) that ship without endless revision rounds. Use when creating an explainer video, animated essay, educational motion graphic, or restyling one; covers the locked visual spec, object sheet, style-frame approval gate, closed captions from the voice-over script, animation standards, and animated QA.
category: creative-design
---

# Explainer Motion Graphics

A production system for narrated explainer videos, distilled from building
one through eleven versions. The lesson: revisions come from spec decisions
made after rendering, not from bad drawing. Lock the spec first, approve
style frames once, and the full render is a formality.

## Locked visual spec (start here, do not downgrade)

- **Fidelity from frame one.** Never build flat icons "to upgrade later".
  Every object is three-tone: base color + hard blue-violet shade
  (`#2A2350` mixed in) on the right/bottom + warm tint (`#FFF6E0` mixed in)
  highlight on the left/top. One consistent light source, top-left.
  Contact shadows under everything that stands on the ground.
- **Material detail.** Metal gets bolts, bevels, specular streaks. Wood
  gets grain and knots. Fabric gets fold shading and stitching. Paper gets
  text lines, folded corners, seals. Stone gets facets and cracks.
  Characters get hair, face, collar, buttons, pockets, seams, shoes with
  soles and laces. Detail is what makes an object recognisable; a crown
  without gems and band reads as spikes, a cap without visor and badge
  reads as boxes.
- **Composition.** No illustration box/card. The illustration stage fills
  65-75% of frame height, figures large enough to read expression and
  action on a phone. Coloured-world backgrounds per chapter (dark value,
  focal objects carry the strongest light-dark pairing). Illustration
  dominates text. No slide/part-number navigation.
- **Text.** Bottom text is closed captions from the voice-over script,
  chunked 4-9 words, hard-switching with narration progress. Never point
  captions that summarise instead of transcribe. Caption and illustration
  show the same beat at the same time.
- **Reuse the component library.** `templates/shared.tsx` ships Person
  (poses, `arm="none"` for custom overlay arms), Police, Crown, Banner,
  Arrow, Check, Cross, Ground, plus shade/tint helpers. Extend it; do not
  redraw primitives per project. Character identity (skin, hair, trousers)
  is deterministic from shirt color, so the same character is consistent
  across scenes and different characters look different.

## Pipeline (one approval point)

1. **Brief.** One sentence: what the viewer should understand or feel.
2. **Visual metaphor per beat.** Each narration beat gets one image that
   can change on screen. If it cannot move or transform, it is not a
   metaphor yet.
3. **VO script + caption chunks.** Write narration per scene, record or
   synthesise audio, derive scene durations from audio. Chunk captions
   4-9 words respecting sentence/comma boundaries; timing proportional to
   character count over scene duration minus end breath, or word-level
   timing when available.
4. **Object sheet.** Before drawing scenes, list every object with its
   identifying details, material, and why each detail exists
   (`templates/object-sheet.md`). Every detail must be explainable from
   the narration or deleted. Unexplained decoration is the top source of
   "what is that thing?" revisions.
5. **Style frames at final fidelity.** One key frame per scene, judged as
   stills: 2-second readability without caption, grayscale test (objects
   that vanish in grayscale will blend in color), thumbnail test, one
   focus per frame, proportion as hierarchy (what narration discusses is
   biggest). **This is the approval point.** Fix weak frames here.
6. **Animation.** Main action first, then idle/secondary motion.
   Standards at 30fps: micro accent 6-10f, enter/exit 12-18f, beat
   transition 18-30f, stagger 3-5f, hold 15-30f after important events.
   Anticipation 4-8f, overshoot 2-4% settling in 6-12f, follow-through
   offset 2-5f, arcs not straight slides. Living things and machines
   idle (60-90f cycles, 1-2% amplitude, phase-offset unless common-fate
   group motion is intended). Easing presets: enter ease-out cubic,
   in-frame move ease-in-out cubic, pop spring damping 12-16, heavy
   spring damping 18-24 mass 1.5-2.5, exit ease-in cubic faster than
   enter. No ad-hoc numbers per scene.
7. **Transitions by narrative relation, with a pivot object** present on
   both sides: same subject -> object continuity; cause-effect ->
   animated connector, effect starts after contact; contrast -> match
   cut; scale change -> camera push/pull; time/place -> object wipe or
   whip pan; emphasis -> hard cut on the VO keyword. Plain crossfade as
   default reads as a slideshow; ghost double-images are a defect.
8. **Animated QA** (see below), then full render.

## Animated QA (stills are not enough)

- Contact sheets at several timestamps per scene plus transition strips
  (`scripts/qa_contact_sheet.py`). Defects that only exist in motion:
  double arms/legs (animated overlays must replace built-in limbs, use
  `arm="none"`), floating hands detached from arm ends, ghost crossfades,
  captions one beat ahead of illustrations.
- Exactly two arms and two legs per figure, in every frame.
- Relationship lines land on their target objects and move with them.
- Motion quantity (`scripts/motion_qa.py`): sample frame difference every
  0.5s; near-static steps target 0%, no static run over ~1s. A piece
  that is half static holds is a slideshow with narration.
- Grayscale sheet of the final render; focal objects must still separate
  from the background.
- Full checklist: `templates/qa-checklist.md`.

## Gestalt and hierarchy rules

- One focus per beat; strongest value contrast and saturation reserved
  for it. Pick colors on the real background, never in isolation.
- Proximity implies relationship, similarity implies grouping, moving
  together (common fate) reads as one mass.
- Figure-ground separation unambiguous unless ambiguity is the metaphor.
- Silhouette first, then 1-3 identifying details, then decoration.
- Assets built to move: layered parts with correct pivots (head, arms,
  wheels, flags, needles, doors) from the first drawing; gaze directed
  toward the subject guides the viewer's eye.

## Rendering

Remotion compositions: a `StyleFrames` composition (frame = scene index)
for the approval gate, the main composition for the piece. Heavy renders
go to CI shards (e.g. GitHub Actions, one shard per scene group, concat +
audio mix in a merge job); poll the run by pushed commit SHA, never by
"latest run", or you will download the previous version's artifact.
Deliver a compressed copy (CRF 24) alongside the full-quality file.

## Anti-revision summary

Lock fidelity, composition, and caption format before building. Approve
style frames once. QA in motion. Every late spec change costs a full
version; every early spec decision is free.
