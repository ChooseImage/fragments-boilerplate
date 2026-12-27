# Learning Progress

Shared notes for Billy and coding agents. Read this at the start of a Fragments / TSL session, then append a dated entry before ending.

Dates are Asia/Taipei (UTC+8). Check the current TPE date before logging. Do not use a stale session date or UTC.

When logging a session, record more than topic names. Capture the questions Billy asked, what those questions show, what clicked, and which gaps are still open. The log is for identifying learning, not just listing coverage.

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
- Last updated: 2026-12-27 (TPE, UTC+8)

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

Open questions from the `original_shapes.ts` sessions. Use these as the next check-in, not as a list of topics already mastered.

- Can Billy look at a line and say which coordinate space it reads: `uv()`, `uv_normal`, or folded `_uv`?
- After `uv_normal`, does `-1…1` still feel like a position range, separate from a color range?
- Can Billy predict `step(0.25, o)` on a sine without looking it up: threshold first, then hard `0` / `1`?
- After `step`, does `mix(-0.5, 0.5, o)` feel like a chooser between two offsets, not a smooth blend?
- Can Billy inspect a stage by returning it as color, and remap negatives before judging the picture?
- In the loop, can Billy name what `addAssign` does to brightness, separate from `mulAssign`?
- Can Billy say what `_uv` is for on each pass: fold, then mask (`_uv.x`) and color (`_uv.y`), while the band sine still uses `uv_normal`?
- Do the two `y.assign(mix(...))` lines feel like left mask, then right mask on the already-masked `y`?
- What does `bloomEdgePattern` do when its input is already-shaped `y`, rather than a distance / coordinate field?
- Why did the sketch still look different from the textbook after the extra grayscale pass was removed? That visual mismatch was never pinned to a specific on-screen difference.
- `sin`, `abs`, and grayscale output were used, but not walked as carefully as `step` / `mix`.
- GLSL syntax and mental model
- SDF thinking vs immediate-mode drawing
- Helper parameter meanings without looking them up
- `Loop({ end: float(...) })` vs `type: 'float'`

## Session log

### 2026-12-25 to 2026-12-26 TPE — `src/sketches/test.ts`

First TSL sketch walkthrough. Covered node objects, `.toVar()`, swizzles, column indexing, `fract` bands, the loop, and color helpers. Billy debugged banding by turning off `scalar`, `offset`, and x-repetition, then found leftover repeats from `fract` on wide aspect UVs.

### 2026-12-26 TPE — moving on

Opened `src/sketches/original_shapes.ts` in the evening (TPE). Progress file created so later sessions can see where and when this left off.

### 2026-12-26 to 2026-12-27 TPE — `src/sketches/original_shapes.ts`

Started the evening of 2026-12-26 TPE and continued on 2026-12-27 TPE. Sketch is not finished; session paused 2026-12-27 TPE.

#### Questions Billy asked

These are the actual questions, in order. They show where the sketch stopped being obvious.

1. What is `uv_normal`, and what do `.mul()` and `.sub()` mean?
2. Why did `test.ts` not center UVs this same way?
3. What does `step` mean, and what does `mix` on the next line do?
4. How can I draw `step(0.25, o)` out so I can see it? Then elaborate `mix` and the lines after it.
5. Is `return vec3(o)` a normal way to debug, since TSL is hard to `console.log`?
6. What is `uv_normal`'s range of `-1` and `1`?
7. Explain the loop and oscillations.
8. Can I think of the loop as amplifying color strength by the power of `oscillations`?
9. The textbook calls this a fractal operation that creates layered, warped bands. What is that?
10. How does this wrapping operation relate to recursion?
11. Who is using `_uv`? It seems only to keep getting assigned.
12. What are `cosinePalette` and `bloomEdgePattern`, and how do I use them?
13. Why does my sketch look different from the textbook sketch?
14. It still looks different now.
15. What are `stime`, `offsetX`, and `smoothstep` doing? The two `y.assign` lines look like they overwrite each other.

#### What those questions show

- **Node math is still new.** Asking what `.mul()` and `.sub()` mean shows that TSL method chains are not yet as automatic as JS `*` and `-`.
- **Coordinate spaces are easy to mix up.** Comparing `uv_normal` with `test.ts` shows Billy noticed two centering recipes and wanted the reason, not just the formula. Later, asking the range of `-1…1` shows the remap still needed a spatial picture: left/bottom negative, center `0`, right/top `1`.
- **A number is not yet a picture.** After `step` and `mix` were explained, the next need was “how can I draw this out to see it?” That is the right shader instinct, and it was not yet a habit.
- **Debugging method clicked mid-session.** Asking whether `return vec3(o)` is a convention shows Billy found the inspection tool and wanted to know if it was legitimate. That is a useful turning point.
- **Loop accumulation was guessed from the wrong operator.** “Amplifies by the power of oscillations” mixed up `mulAssign`, repeated addition, and exponentiation. The useful correction: `addAssign` stacks the same `y`, about `1 + oscillations` times, then the screen clamps.
- **The textbook word “fractal” needed a concrete recipe.** Billy asked what the operation is, then how wrapping relates to recursion, then who reads `_uv`. That last question is strong debugging: a value that is only reassigned is not yet part of the picture.
- **Helpers were still opaque.** Asking what `cosinePalette` and `bloomEdgePattern` are, and how to use them, shows the earlier black-box pass was not enough once those helpers entered this sketch.
- **Visual comparison is still unresolved.** After the leftover grayscale pass was removed, Billy still saw a difference from the textbook. The code now matches the pasted snippet, but the on-screen mismatch was never described in detail, so the cause is still open: time, aspect, brightness, or something else.
- **Sequential writes are not yet obvious.** Asking whether two `y.assign` lines overwrite each other shows `.assign()` still feels like replacement, not “edit the current `y`, then edit it again.”

#### What clicked

- `uv().mul(2).sub(1)` as a remap from corner-origin `0…1` to centered `-1…1`.
- `test.ts` did center, through `screenAspectUV`, because SDF drawing also needs aspect correction.
- `step` as a hard on/off test; `mix` as a blend that becomes a chooser after `step`.
- Returning a value as color, including early return, as the way to see a stage.
- `_uv` was unused until the textbook mask and palette lines were added.
- The two `y.assign(mix(...))` lines stack: left window edge, then right window edge.

#### Gaps still visible in the work

- The band shape `y` is still built from `uv_normal`, while folded `_uv` drives the sliding window and the palette. That split is in the textbook too, but it is easy to miss.
- `bloomEdgePattern(y, …)` is fed the already-shaped band value. That can make a picture, and it is what the textbook does, but the helper’s usual contract is a field or distance.
- `sin`, `abs(y.sub(0.3))`, and `y.mulAssign(x)` were used as building blocks without the same slow inspection as `step` and `mix`.
- The loop still ignores `i`. Layer differences come from folding `_uv`, not from the counter.
- Comments still say “random amount” and “offset and time,” while the current `offset` is a stepped sine and `x` does not use `time`.
- The leftover grayscale block is commented out, not removed. Fine for now, but it is a reminder that the sketch was compared to the textbook before the files matched.

#### Next session check-in

Start by asking Billy to narrate one pixel through the current loop, without looking at notes:

1. Where is this pixel in `uv_normal`?
2. Is `o` `0` or `1` after `step`, and which x-offset does that choose?
3. What does this pass do to `_uv`?
4. Does the sliding window keep this pixel’s band, or flatten `y` to `1`?
5. What do `cosinePalette` and `bloomEdgePattern` each contribute before `addAssign`?

If that narration stalls, inspect the stalled value by returning it as color.
