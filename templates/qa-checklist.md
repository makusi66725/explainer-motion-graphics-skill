# Animated QA checklist

Run on the rendered video, not only on style frames.

## Stills (style-frame gate)
- [ ] Each frame readable in 2 seconds without the caption
- [ ] Grayscale test: focal objects separate from background
- [ ] Thumbnail test: main action clear at phone size
- [ ] One focus per frame; narrated subject is biggest/clearest
- [ ] No unexplained detail (object sheet audit)
- [ ] No illustration box, no slide navigation, stage 65-75% of frame

## Motion (contact sheets + transition strips)
- [ ] Exactly two arms and two legs per figure in every frame
- [ ] No floating hands detached from arm ends
- [ ] No ghost crossfades or double labels mid-transition
- [ ] Pivot object carries the eye across every scene cut
- [ ] Living things and machines idle; no frozen holds over ~1s
- [ ] Relationship lines land on targets and move with them
- [ ] Effects start after causal contact

## Captions and sync
- [ ] Bottom text is closed captions from the VO script, 4-9 word chunks
- [ ] Caption and illustration show the same beat (not one ahead)
- [ ] Caption readable: contrast, size, max 2 lines, safe area

## Numbers
- [ ] Frame-difference sampling: near-static steps ~0%
- [ ] Duration, fps, resolution, audio present and correct
- [ ] Correct artifact verified (commit SHA, not "latest run")
- [ ] Compressed delivery copy made (e.g. CRF 24)
