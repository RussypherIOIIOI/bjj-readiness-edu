# Animation readability audit — Purple Belt Readiness

Date: 2026-12-03 · Baseline revision: `7a15efa` (remediation below) · Method: `ui-ux-audit` skill + independent `ui-ux-reviewer` agent

**Goal under test:** "The animations are readable without confusion or poor illustration. I can follow the text and the animations and visuals to completely understand the moves."

## Verdict

**Not met.** The page cannot yet teach the moves from pictures:

- Only **8 of 107** cards have any visual. The other 99, including every two-person technique, are text only.
- Of the **34 frames** in those 8 cards, only **6** clearly show what their step text says (17 partial, 11 fail; frame table below). Every card has at least one frame that is wrong or can't be read.
- **Play makes things worse.** In-between frames blend joints in straight lines, so limbs shrink by up to 89% and joints pass through the mat in the middle of a motion.

The 3D engine and the page layout are a usable base. What fails is the posing accuracy, the camera choices and the tween method. Those are fixable.

## Remediation (same day, after the audit)

The findings below are the **baseline** audit of `7a15efa`. This section records what was then changed and how it was checked.

| Finding | Status | What changed | Evidence |
| --- | --- | --- | --- |
| F3 Tweens distort the body | **Fixed** | `Pose3D.mix` rebuilds each in-between frame from rotations: pelvis and chest frames slerp, head/face and each limb segment rotate in their parent frame, hands and feet that stay put or slide on the mat are held by IK, and any extra floor penetration lifts the body. | `tween-check.js`: 0 of 26 Section 1 transitions and 0 of the two-person drafts fail (bone change 0.0%, no added floor penetration, no jump at key frames; was up to 89%). Strips: `animation-audit/after/tween-*.png`. |
| F4 Step text lags the motion | **Fixed** | Step highlight, badges and body switch to the next step as the motion starts; pausing mid-motion settles on that step; a "Step 3 of 4 · Roll" label sits on the picture. | Code (`viewer.js` `v3play`, `v3mark`); label confirmed in the browser. Playback timing not watched live (hidden pane). |
| F2 Frames contradict text | **Fixed (all 8 cards)** | Section 1 re-posed: per-step cameras aimed at the contact each step names, fixed cameras for moves that travel, world-anchored feet, elbow poles that stay off the mat, a `face` direction for head turns. | Independent reviewer: all 8 Section 1 cards pass every frame (several rounds; the roll and bridge took a follow-up pass). Sheets: `animation-audit/after/`. |
| Publish gate | **Added** | `gb.js` gives a card its 3D view only when the engine checks are clean on every frame and the card has no `hold`. It prints the held cards. | `node gb.js` → posed 8, held 0. |
| Cards held, then fixed | **Done** | The forward roll and bridge were held as text only, then re-posed. Roll: step 3 is the touchdown on the back of the right shoulder (head 25+ cm off the mat, hips stacked, feet in the air), and Play passes through a mid-roll pose on the back (new `via` option), so the head stays at least 8 cm off the mat throughout. Bridge: step 4's hand lands beyond the crown, so the head stays visible. Both passed review and publish. | Page check: all 8 cards have 3D viewers, no console errors. |
| F5 Facing direction | **Partly fixed** | Figures now have eyes, so the facing direction reads. Left/right limb shading not done. | Contact sheets. |
| F1, F6–F10 | Open | Not in this change. | |

Still can't be drawn: "palms down" (hands are spheres). Known rough edges: during the roll the camera swings about 155° between steps 3 and 4, and at mid-motion from step 2 to 3 the head is out of view. Not yet checked: real-time Play on a visible screen, and a learner using the pictures.

## Scope and coverage

| Area | Result | How it was checked |
| --- | --- | --- |
| All 34 frames of the 8 published cards (Section 1) | Tested | Headless Chrome contact sheets via `poses/sheet.html`; each frame compared with its step text in `poses/s1.js` by me and, separately, by a reviewer agent |
| Tween (Play) frames | Tested numerically + one live capture | `docs/animation-audit/tween-check.js` measures bone length and lowest joint at t = 0.25/0.5/0.75; live midpoint render captured |
| Play/step-text sync | Code-verified, **not observed live** | `poses/viewer.js` `v3play`. The browser pane was hidden, so `requestAnimationFrame` never fired. |
| Mobile 375 px layout | Tested (static) | Built-in browser, mobile preset |
| Offline/CDN failure | Tested | Opened `site/index.html` with no network |
| Draft poses (4.1, 4.2, 7.1, Section 3) | Out of scope | Not published. `warn.js` reports many overlaps and reach errors there (see `node warn.js`). |
| Decision map, screen reader, real-learner test | Not tested | Needs a human. See the end. |

Evidence labels: **V** verified (observed or measured), **C** verified by reading code, **I** inferred, **H** human check required.

## Findings (ranked by impact on the goal)

### F1 · Critical · V — 99 of 107 cards have no picture
- **Where:** every card except 1.1-0…1.4-1. `document.querySelectorAll('.card.animated').length === 8` of 107.
- **Impact:** every partner technique (guard, mount, side mount, back, sweeps, passes, submissions, self-defense) is text only. A visual learner can't "completely understand" these moves.
- **Repair:** this is the existing roadmap (constraint solver, then closed guard, mount, side mount…). Until then, label the text-only cards as such ("Picture coming — text is complete") so the gap is clear and isn't read as a loading failure.
- **Verify:** count of `.card.animated` per section; every new card passes the frame review below.

### F2 · Critical · V — Several frames contradict their step text
Worst cases (full table below):
- **1.1-3 Forward roll, step 2 "Tuck":** hands float 14–20 cm above the mat although the text says "right hand on the mat". Feet are 6–10 cm *below* the mat (engine warning shown on the frame).
- **1.1-3 step 3 "Roll":** the figure is upside down in a headstand-like tangle. The shoulder-to-opposite-hip path can't be seen.
- **1.2 Technical lift, steps 3–4 "Lift"/"Swing":** the posted left hand is 15–17 cm off the mat. That hand is what the lift pushes on.
- **1.4-0 Hip escape, step 1 "Turn: onto your left side":** from the 55° overhead camera the body reads as flat on its back. Step 3 "Push" looks almost the same as step 1, so the hip travel isn't visible.
- **1.4-1 Reverse hip escape, steps 2 "Dig" and 3 "Pull":** the two frames are nearly identical. The feet-first travel isn't shown.
- **1.3 Bridge, step 3 "Shoulder":** looks like step 2, with the left elbow 13 cm below the mat. In step 4 "Reach" the left arm doesn't go across the head.
- **1.1-3 step 4 "Finish":** the body vectors are copied from the *right*-side fall, but the left arm slaps, reaching across the body (C, `s1.js`). The landing side is mirrored.
- **1.1-2 Front break fall, step 3 "Land" / step 4 "Toes":** the figure is tiny and seen end-on. The forearm triangle, turned head and raised hips can't be seen.
- **Impact:** the project's own rule says an approximate image is worse than none. These frames teach the wrong shape.
- **Repair:** fix the poses so the engine warnings reach zero (make zero warnings a publish gate: `node warn.js <ids> s1.js` must print nothing). Re-pose the steps where nothing visibly changes so the key change is obvious. Until a card passes, hide its viewer (`v3:false` in `gb.js`), as CLAUDE.md requires.
- **Verify:** zero `warn.js` lines for the card, and every frame scored "pass" in a fresh contact-sheet review.

### F3 · Serious · V — Play tweens distort the body
- **Where:** `Pose3D.mix` (`poses/pose3d.js:497`) blends every joint position in a straight line.
- **Evidence (`tween-check.js`):** forearm length changes by 89% at the midpoint of Back break fall 3→4, 70% for Forward roll 3→4, 65% for Forward roll 2→3, 51% for Technical lift 4→5. Joints go below the mat mid-tween in Forward roll 1→2 (−6 cm), Bridge 2→4 (−9 cm) and Reverse hip escape 1→3 (−3 cm). Live capture at the midpoint of Back break fall 3→4: both arms collapse into the chest (`animation-audit/tween-midpoint-back-fall-3to4.jpg`).
- **Impact:** the motion between steps is what a learner watches, and it shows impossible bodies. That's the "confusion / poor illustration" the goal rules out.
- **Repair:** interpolate the *pose inputs*, not the output joints. Blend the root (`at`), the `up`/`fwd` frames (slerp), and the limb targets, then re-run `solveStep` at each tween sample so bone lengths stay fixed. Clamp every joint to y ≥ 0. Add an intermediate key pose where a move rotates more than ~90° (roll, slap). Cheaper fallback: cross-fade between solved frames, or switch frames with no tween.
- **Verify:** re-run `tween-check.js`: bone change ≤ 3% and lowest joint ≥ 0 for every transition.

### F4 · Serious · C — Highlighted step text lags the motion
- **Where:** `v3play` in `poses/viewer.js`. During the 950 ms tween from step k to k+1, the list still highlights step k. It moves to k+1 only after the motion ends. The limb badges and "moves now" glow switch to step k+1 at the tween midpoint (`mix`: `hl: t < 0.5 ? a.hl : b.hl`).
- **Impact:** for about half a second the text, badges and body each describe a different step, so you can't tell which sentence the motion goes with.
- **Repair:** highlight step k+1 (and its badges) when the tween *starts*, as the older player in `site/index.html` (~line 1086) already does, then hold the finished pose for the 1.5 s pause. Show the current step's keyword on the canvas (e.g. "3 · Roll") so text and picture are in one place.
- **Verify:** play a card while watching; step number, badges and pose change together.

### F5 · Serious · I — You can't tell left from right, or which way the body faces
- **Evidence:** every limb of "you" is the same blue. The only side cues are the RH/LH/RL/LL badges, and they appear only on highlighted limbs. Several cameras show the back of the head (Side break fall step 1) or a face-less overhead view (hip escapes). The steps all depend on side ("right leg across in front of your left", "onto your left side").
- **Repair:** give the right-side limbs a slightly different shade or a stripe on the sleeve and trouser, and always show a nose or face marker. Add a small fixed compass in a corner ("head ↑ / feet ↓" for ground drills). Pick cameras that show the front of the body for the side being taught.
- **Verify (H):** ask someone new to the page which hand moves in each frame without reading the badges.

### F6 · Moderate · V/I — Highlight colours collide; some highlights sit on the wrong limb
- **Evidence:** hands are always orange-gold (`0xff7a00` lit through sRGB), and the "moves now" glow is gold (`0xffb000`, 30%). A highlighted hand and a non-highlighted hand look almost the same in renders. The legend says orange = "Your hands", but on screen the hands look yellow.
- Roll (1.1-0 #3) and Shoulder (1.3 #3) highlight the legs, but those steps are about the spine and the shoulder. The badges say RL/LL ("leg") while the legend says "Your feet".
- **Repair:** colour hands and feet neutrally (skin and blue) when they aren't moving. Reserve one strong colour plus the glow for "moves now" only.

### F7 · Moderate · V — Camera, scale and a featureless figure hide the key detail
- **Evidence:** Front break fall steps 3–4 and Hip escape use far or overhead cameras, so the figure fills under 25% of the canvas. On mobile the canvas is 324×223 px. The close-up inset exists in the renderer but is turned off in the page (`inset: false`).
- Hands are spheres and the head has only a small nose, so "palms down", "chin tucked", "head turned", "forearm triangle" and "rounded spine" can't be drawn at all. The mat is a plain gradient, so travel across it (both hip escapes) is invisible.
- **Repair:** give the hands a flat palm, show which way the face points, and curve the spine. Add a faint mat grid and a ghost of the previous step's pelvis and feet so travel is visible. Frame each step tightly on the limbs that move (autoCam already has this data). Turn the inset back on for steps whose action happens at a hand or foot, placed where it doesn't cover the body. Fixed high cameras per step read better than rotation (CLAUDE.md lesson).

### F8 · Moderate · V — Offline, the page blames WebGL
- **Evidence:** with no network, three.js (cdnjs) fails to load and every viewer says "The 3D view needs WebGL, which this browser has turned off" (`animation-audit/offline-webgl-message.jpg`). `v3renderer` treats a missing `THREE` as no WebGL.
- **Impact:** at the gym, with weak Wi-Fi, all pictures vanish and the message gives the wrong cause.
- **Repair:** inline `three.min.js` in `index.html` (it's already "single self-contained"), or show a separate message: "Couldn't load the 3D library — check your connection."

### F9 · Minor · V — Steps aren't keyboard operable; the current step isn't announced
- **Evidence:** `ol.steps li` take clicks only (`tabIndex -1`, no role). There is no `aria-live` region.
- **Repair:** make each step a `<button>` (or `tabindex=0` + Enter/Space). Add `aria-current="step"` on the active step. (WCAG 2.1.1)

### F10 · Minor · V — On mobile only steps 1–2 fit beside the picture
- At 375 px, steps 3+ are below the fold while the picture plays. The on-canvas step label from F4 fixes this too.

## Frame-by-frame review (Section 1)

Scored separately by me and by the reviewer agent from the same contact sheets. The scores below are the agreed result. ⚠ = the engine flags a reach or below-mat error on that frame.

| Card | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| 1.1-0 Back break fall | ✅ Squat | ❌ Chin: looks the same as frame 1; arms not crossed, no visible tuck | ◐ Roll: reads as sitting, rounded spine not shown; legs highlighted | ❌ Slap ⚠: left arm hidden, arms not at 45°, hands 4 cm short | |
| 1.1-1 Side break fall | ◐ Sweep: can't see "across" from the front camera | ◐ Drop ⚠: sits square on the seat, not on the right hip | ❌ Slap: reads as lying on the back; arm next to the head | ◐ Chin: hand on the belt shows only via the badge | |
| 1.1-2 Front break fall | ✅ Start | ◐ Arms: forearm triangle not visible | ◐ Land: forearms hidden, legs already straight (that's step 4) | ❌ Toes ⚠: looks the same as frame 3; elbows through the mat | |
| 1.1-3 Forward roll | ◐ Stance: forward foot and "wheel" arm not readable | ❌ Tuck ⚠: hand 14–20 cm off the mat, feet through the mat | ❌ Roll: headstand look contradicts "the neck carries no weight" | ❌ Finish: the right-side landing body was reused, so a left-arm slap reaches across it (mirrored, C) | |
| 1.2 Technical lift | ✅ Sit | ◐ Post: posted hand hidden | ❌ Lift ⚠: posted hand 15 cm off the mat | ❌ Swing ⚠: hand 17 cm off, swung leg hidden, knee through the mat | ◐ Stand: stagger not visible |
| 1.3 Bridge | ✅ Feet | ✅ Drive | ❌ Shoulder ⚠: looks the same as frame 2; elbow 13 cm below the mat | ◐ Reach: the cross to the right side isn't clear | |
| 1.4-0 Hip escape | ◐ Turn: reads as on the back (body tilted only 45°) | ◐ Frame: hands point at the ceiling | ◐ Push: looks the same as frame 2; no floor reference | ◐ Fold ⚠: hands 9–19 cm short of the knees | ✅ Reset |
| 1.4-1 Reverse hip escape | ◐ Side ⚠: reads as on the back | ◐ Dig ⚠: shoulder dig not shown | ❌ Pull ⚠: can't be told apart from frame 2 | ◐ Switch: tangled limbs | |

**Totals: 6 pass, 17 partial, 11 fail.** Three cards (1.1-2, 1.1-3, 1.2) fail outright on the project's "approximately right is worse than none" rule and should go back to text only until re-posed. The others need targeted re-poses.

## Recommended order of work

1. **F3 + F4 first** (engine and viewer, one change each). They affect every current and future card.
2. **F2:** re-pose the failing frames, with zero `warn.js` warnings as the publish gate. Hide failing viewers until they pass.
3. **F5–F7:** figure design and camera framing, before posing two-person scenes. With two bodies, side and facing cues matter more.
4. **F8–F10:** quick fixes.
5. **F1:** continue the roadmap, putting each new card through this same contact-sheet review.

## Needs a human

- Watch Play on a real screen to confirm F4 timing. Automated playback couldn't run in the hidden pane.
- Have a training partner try the steps from the pictures alone and note where they hesitate. That is the real test of the goal.
- Check the BJJ details (e.g. arm angle on the slap, where the roll makes contact) with a coach. This audit judges whether the picture matches the text, not whether the text is right.

## Reproduce

```bash
cd poses && npm install
node warn.js 1.1-0,1.1-1,1.1-2,1.1-3,1.2-0,1.3-0,1.4-0,1.4-1 s1.js
node ../docs/animation-audit/tween-check.js "$(pwd)"     # bone stretch / floor per tween
# contact sheet (Windows Chrome example):
"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --use-angle=swiftshader --window-size=1580,720 --virtual-time-budget=8000 --screenshot=out.png "file:///<repo>/poses/sheet.html#1.1-0,1.1-1"
```
