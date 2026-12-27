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

- Status: `src/sketches/original_shapes.ts` in progress; matches the textbook loop, paused for the day
- Last updated: 2026-12-27

## Concepts covered

- TSL `Fn` builds a shader graph; the GPU runs it per pixel
- Nodes vs assigned values: no `.toVar()` = expression; `.toVar()` = shader local
- Swizzles (`.x`, `.y`) and index getters (`[0]`) return nodes
- `screenSize`, `uv()`, `screenAspectUV`
- `domainIndex` = `floor(x * repeats)` as a per-column lookup key
- `fract` tiling, including leftover repeats after changing `mul(40)` to `mul(1)`
- Per-column `scalar` from `simplexNoise3d`
- `sdBox2d` returns distance, not a p5 `rect()`
- `bloomEdgePattern`: field in, glow mask out
- `cosinePalette(t, a, b, c, d)`: number in, RGB out
- `Loop` is a shader `for` loop; in `test.ts` the body ignores `i` and stacks the same glow 5 times
- TSL math methods: `.mul()`, `.sub()`, `.add()`, `.assign()`, `.addAssign()`
- `uv().mul(2).sub(1)` remaps `0…1` UVs to `-1…1`, center at `(0, 0)`
- `test.ts` already centered with `screenAspectUV`; that helper also aspect-corrects
- Debug convention: `return vec3(value)` or early return; remap values outside `0…1` before viewing
- `step(edge, value)`: hard `0` / `1` test; threshold comes first
- `mix(a, b, t)`: blend, same idea as p5 `lerp`
- `smoothstep(edge0, edge1, value)`: soft ramp instead of a hard `step`
- Sequential `.assign()` overwrites, but the second write can still use the first result
- Fractal-like loop: fold `_uv`, redraw, `addAssign`; unused `_uv` only brightens the same picture
- `stime` + `offsetX` + two `smoothstep` mixes: sliding vertical window over the bands

## Still shaky / next

- Finish `original_shapes.ts` walkthrough if anything in the loop still feels opaque
- GLSL syntax and mental model
- SDF thinking vs immediate-mode drawing
- Helper parameter meanings without looking them up
- Why `bloomEdgePattern` wants a field / distance, and what happens when it is fed an already-shaped `y`
- `Loop({ end: float(...) })` vs `type: 'float'`

## Session log

### 2026-12-25 to 2026-12-26 — `src/sketches/test.ts`

First TSL sketch walkthrough. Covered node objects, `.toVar()`, swizzles, column indexing, `fract` bands, the loop, and color helpers. Billy debugged banding by turning off `scalar`, `offset`, and x-repetition, then found leftover repeats from `fract` on wide aspect UVs.

### 2026-12-26 — moving on

Opened `src/sketches/original_shapes.ts`. Progress file created so later sessions can see where and when this left off.

### 2026-12-26 to 2026-12-27 — `src/sketches/original_shapes.ts`

Worked through centered UVs, `mul` / `sub`, `step`, `mix`, debug-by-return, the unused `_uv` wrap, palette + bloom helpers, and the sliding `smoothstep` window. Billy noticed `_uv` was only being reassigned, compared the sketch to the textbook, and asked whether the two `y.assign` lines wipe each other. Sketch is not finished; session paused 2026-12-27.
