# Learning Progress

Shared notes for Billy and coding agents. Read this at the start of a Fragments / TSL session, then append a dated entry before ending.

## Learner

- Name: Billy
- Role: Designer
- JS: comfortable
- p5.js: more comfortable than GLSL; preferred analogy source for drawing, masks, and “what does this pixel do?”
- GLSL: weak. Do not assume `.frag` fluency. If a GLSL comparison helps, keep it short and translate it back to p5 or plain JS.
- TSL: first contact, started 2026-12-25
- Note: p5.js is intellectually farther from TSL than GLSL is. Use p5 for intuition, then map the idea onto shader nodes. Do not pretend p5 and TSL are the same model.

## How to explain

- High level first, then one step at a time
- Prefer contracts: what goes in, what comes out, what changes on screen
- Treat course helpers (`cosinePalette`, `bloomEdgePattern`, `sdBox2d`, `domainIndex`) as black boxes until the picture makes sense
- `console.log` on a TSL node prints the graph object, not the pixel value
- To inspect a value, return it as color

## Current position

- Status: first pass on `src/sketches/test.ts` done; next sketch is `src/sketches/original_shapes.ts`
- Last updated: 2026-12-26

## Concepts covered

- TSL `Fn` builds a shader graph; the GPU runs it per pixel
- Nodes vs assigned values: no `.toVar()` = expression; `.toVar()` = shader local
- Swizzles (`.x`, `.y`) and index getters (`[0]`) return nodes
- `screenSize`, `uv()`, `screenAspectUV`
- `domainIndex` = `floor(x * repeats)` as a per-column lookup key
- `fract` tiling, including leftover repeats after changing `mul(40)` to `mul(1)`
- Per-column `scalar` from `simplexNoise3d`
- `sdBox2d` returns distance, not a p5 `rect()`
- `bloomEdgePattern`: distance in, glow mask out
- `cosinePalette(t, a, b, c, d)`: common cosine-palette recipe, opaque inputs
- `Loop` is a shader `for` loop; in `test.ts` the body ignores `i` and stacks the same glow 5 times

## Still shaky / next

- GLSL syntax and mental model
- SDF thinking vs immediate-mode drawing
- Helper parameter meanings without looking them up
- `original_shapes.ts`: `uv().mul(2).sub(1)`, `sin`, `abs`, grayscale output

## Session log

### 2026-12-25 to 2026-12-26 — `src/sketches/test.ts`

First TSL sketch walkthrough. Covered node objects, `.toVar()`, swizzles, column indexing, `fract` bands, the loop, and color helpers. Billy debugged banding by turning off `scalar`, `offset`, and x-repetition, then found leftover repeats from `fract` on wide aspect UVs.

### 2026-12-26 — moving on

Opened `src/sketches/original_shapes.ts`. Progress file created so later sessions can see where and when this left off.
