# Posing a card

How to give a technique card its 3D frames. Read `CLAUDE.md` first (pose format, rules, lessons). Work from `poses/`.

## The bar

A purple belt candidate, a visual learner, studies the move from these pictures alone. Every frame shows exactly what its step text says: the right limb, the right side, the right direction. A frame that is approximately right is worse than none. One step per card may be words only (`textOnly: 'reason'`), and only after honest attempts.

## Files

- One file per checklist line: `poses/cards/<code>.js` (for example `cards/3.2.js` holds `TECH['3.2-0']` and `TECH['3.2-1']`). Wrap it in `(function () { ... })();` with the closing `})();` at the start of the last line. `load.js` picks it up by itself.
- Shared positions: `LIB` (lib.js) and `CG` (data.js, plus what other card files add: `CG.smTop`, `CG.smBottom`, `CG.kobTop` in cards/3.1.js and 3.4.js, `CG.mountTop`, `CG.mountBottom` in cards/3.2.js; read those files). Give your own additions to `CG` a prefix of your own; the loader reports a file that replaces another file's name. Base shared positions from the closed guard file (data.js: `guardY`, `guardP`, `postureP`, `sweptP`, `mountY`). Copy and correct them in your file if they are off; do not edit shared files.
- Use `hold: 'awaiting review'`; after an independent review passes, the card is listed in poses/reviewed.json and published. Changing a published card afterwards does not reach the page until it is re-reviewed (gb.js keeps the reviewed version), so say in your report exactly what moved.
- If one step of the text holds two positions, reword with `text: { s: [...], k: '...' }` on the card (Gracie Barra terms, same plain style, at most 6 steps). Do not bend the pose to a text that cannot be drawn.

## Tools (run from poses/)

```bash
node tools/joints.js 4.2-0 5                  # solved joint positions, to pose the next step from real numbers
node warn.js 4.2-0                            # engine checks; must print nothing
node contacts.js 4.2-0                        # each stated contact, authored and solved
node tools/render.js stills 4.2-0             # out/4.2-0-stills.png: every step with its text
node tools/render.js cams 4.2-0 5 "190,24 265,50 20,20"   # one step from several cameras
node tools/search.js 4.2-0 6 4 8 26000 out/s6.json        # in-between poses for step 5->6: 4 stages, 8 seeds, starting guesses
node tools/search.js use 4.2-0 6 1 "what the body does on the way"
node tools/search.js 4.2-0 6 2 1 0 out/guess.json                  # 0 evaluations: just score your own hand-made in-between poses (fast)
node tools/render.js views 4.2-0 5 "262,30,150 215,40,170"        # the step's close-up from several directions
node ../docs/animation-audit/tween-check.js "$(pwd)" '^4\.2-0$'    # every blend; must say ok
node tools/land.js "$(pwd)" 8.4-0 6 Y            # a roll or throw: head, neck, shoulder and pelvis heights along Play (the head must never carry the weight)
node tools/look.js '^4\.2-0$'                 # named limbs that are hidden, under the close-up box or out of the picture
node tools/render.js blends 4.2-0             # out/4.2-0-blends.png: 7 moments per blend
```

On Windows Git Bash pass `"$(pwd -W)"` to tween-check. Look at every render yourself.

## Order of work

1. **Think through the move on paper first.** Who is where, facing which way, which side is which, where each hand and foot is in every step. Most bad cards came from a wrong angle, not a bad camera. The scissor sweep failed 7 reviews because the hips went out the wrong way.
2. Work out the numbers. World: y up, mat at y = 0, cm. `right = fwd x up`. Lying on your back with the head toward -x and belly up, your right is +z. A person facing you has their right on -z. Bones: spine 52, upper arm 30, forearm 32, thigh 45, shin 45, half shoulder width 19, half hip width 10. Radii: torso 13-14, thigh 9.6, shin 6.8, shoulder 8, hip 11.5, head 10.5.
3. Heights: on the back, pelvis y 14. On the side, pelvis y 21 and neck base y 26. Kneeling tall, pelvis y 52; sitting on the heels about 29. Standing, pelvis y 92-96. Knee on the mat y 8, planted ankle y 6. Planted knees and feet use world coordinates; only hands and hooks refer to the other body.
4. Pose all steps, state the contacts the text names with `touch`, use `relax: true`, and keep the solver's changes small: if a body drifts more than about 6 cm, author it nearer to where it ended up. `relax: { wD: 0.3, wS: 6 }` on a step holds the bodies closer and keeps torsos out of the mat.
5. Keep bodies that the text does not move exactly where they were.
6. Render the stills. Read each one as a stranger: what does it say? Then compare with the text.
7. Cameras: choose the side where the named limbs are in front. Stay on one side through the card. Use `fixed: true` with `at` and `dist` when there is a close-up, and shift `at` so the bodies sit clear of it (the close-up covers the top right 40% by 55%; `insetLeft: true` moves it). Use `cams` to compare angles before settling.
8. Close-ups: for a contact hidden between the bodies, the view from over your own head or past their arm, with the parts in the way faded, reads best: `show: true, view: [265, 28], dist: 150, fade: ['Y:upper', 'P:arms']`. Groups: `armR armL arms legR legL legs head torso hips upper`, with `Y:` or `P:`. Faded parts almost vanish, everything else stays solid. `look: [x, y, z]` re-aims the close-up, `node tools/render.js views <id> <step> "az,el,dist ..."` compares directions. Only use one where the main picture does not already show the contact.
9. Blends last, because any change to a pose invalidates them. If a plain blend fails, search with starting guesses: say where the limb goes at each stage (a leg that unwraps from the back swings wide before it comes in front). A partner that falls needs stages so the fall can be seen: tipping, on the side, on the back. Use `cut: 'reason'` only when honest searches fail.
10. Final: warn.js silent, tween-check ok on every blend, look.js lists nothing you cannot defend (a hidden limb gets a hollow, dashed badge on the page), stills and blends looked at once more.

## What the engine now checks for you

Reach, sinking, floating, bodies through each other, limbs through their own body, stated contacts, and since 2026-12-16: an elbow behind the back while the hand is in front, an elbow folded past what a person can do (aim for 35 degrees or more), heads that merge, a hand that lets go mid-blend although it holds the same part in both steps (over 4 cm; since 2026-12-19 "holds" means within 3 cm in both steps, and your own other arm counts, so a figure four that comes apart fails), a foot pressing more than 1 cm into a torso, and, mid-blend, a leg passing more than 12 cm into another leg or into the other body (or 2 cm deeper than a key pose already has it). If the text really says to change the grip, list the hand on the step: `regrip: ['rh']`, or `['P.rh']` for the partner.

## What reviewers have failed

- A contact that passes only because its allowed gap was set to 8 to 16 cm, while the text says the parts touch (a knee "against the tailbone" 10 cm away). Touching means a gap of 3 or less; mark a contact that only means close by with near: true. status.js lists the loose ones.

- A hold that passes its contact check but is anatomically wrong: the choking arm across the mouth instead of under the chin, the hand on top of the head instead of behind it. A contact only proves distance. Look at every hold from the front and the side.
- A partner who has landed but hangs 8 to 11 cm above the mat, or a free leg held in the air for no reason.
- A limb the text names that is hidden behind a body, an arm or the close-up box.
- A foot or hand drawn over the other body so that it seems to poke through it.
- Wrong side: the leg inside instead of outside, the fall away from the trapped arm.
- A body that floats, sinks, or lies at an angle nobody lies at; a limb straight up for no reason.
- Feet pointing up when they should be planted; a knee folding the wrong way.
- Two steps that look the same although the text says something moved.
- A camera that swings while the body turns, so nobody can tell which one moved.
