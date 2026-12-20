# Purple Belt Readiness

Personal study page for a Gracie Barra purple belt re-evaluation. It covers every line of the school's checklist (10 sections, 107 technique cards), each in short numbered steps, plus a Decision map built from the Flow State attack-map data. The user is a visual learner: the goal is a clear image at every step showing exactly where the body, hands and legs go.

## Rules from the user

- Use the Gracie Barra (Carlos Gracie Jr.) system and naming everywhere: GB1 Fundamentals titles where they exist ("Side mount", "Straight armbar", "Sit-up sweep", "Pendulum sweep", "Technical lift", "Straight footlock", Japanese names in brackets for takedowns).
- Images must show exactly what the step text says. No generic search links, no stick figures, no abstract dot maps (all three were rejected).
- An image that is only approximately right is worse than no image. Leave a card text-only until its frames are correct.
- Per-step exception (decided 2026-12-10): a card may publish when every frame but one passes review and that one step cannot be drawn clearly. Mark it `textOnly: 'reason'`; the page shows a "follow the words" panel for it and Play cuts in and out of it without blending. At most one such step per card (the gate enforces it).
- Don't stop to offer options. Do the work and report what is done.

## Layout

```
site/index.html        The page. Single self-contained HTML; loads three.js r128 from cdnjs. Opens directly in a browser.
poses/
  pose3d.js            Posing engine: two-body solver (pure JS, runs in Node) + three.js renderer.
  viewer.js            In-page 3D viewer: play, step sync, drag to rotate.
  lib.js               Position library (stand, kneel, supine, mount, side mount, knee on belly, generic closed guard).
  data.js              Closed guard presets and draft poses for 4.1, 4.2, 7.1 (NOT published yet).
  s1.js                Section 1 Fundamentals: text + poses. Verified, published.
  s3.js                Section 3 Defenses: text + draft poses. NOT published (side mount and knee on belly unclear).
  gb.js                Applies Gracie Barra names/versions to G.json -> G.gb.json; exports poses.json for cards with v3:true.
                       Publish gate: a card gets v3 only if warn-style checks are clean on every frame and it has no `hold`.
                       The same gate runs `Pose3D.blendCheck` (body through body) and `Pose3D.ownCheck` (limb through own body, torso into the mat) on every blend between steps (60 samples, feet included, 2 cm slack).
  integrate.py         Rebuilds site/index.html from G.gb.json, poses.json, pose3d.js, viewer.js.
  warn.js              Automated checks: reach errors, limbs below the mat, the two bodies passing through each other.
  sheet.html, shot.sh  Contact-sheet renderer: every frame of chosen techniques in one PNG, for visual review.
  load.js              Loads the engine and every pose source (lib.js, data.js, s1.js, cards/*.js) for all Node scripts. Card files run after the shared files; one that needs a shared position from a later card file is retried after the others, and a broken one is reported and skipped.
  cards/               One file per checklist line for the newer cards (cards/3.2.js holds 3.2-0 and 3.2-1). See docs/animation-audit/posing-guide.md.
  tools/               render.js (stills, cams, views, blends to poses/out/), search.js (via poses, many seeds), look.js (named limbs a learner cannot see), status.js (one line per card), land.js (head, neck, shoulder and pelvis heights along Play for a roll or throw), joints.js.
decision-map/          Flow State repo export (repo.json) and the scripts that built the Decision map view.
```

Card ids are `<code>-<index>`, e.g. `7.1-2` is the third card under 7.1 (Triangle choke from closed guard). A pose set's step count must equal the card's step count.

## Workflow

```bash
cd poses && npm install                      # three@0.128.0 for the local renderer
node warn.js 1.1-0,1.2-0                     # checks (ids, default every card)
./shot.sh 3.2-0,3.2-1 out.png 1300 "small"   # render frames; needs Chrome (CHROME=path to override). Linux/macOS/WSL/Git Bash.
node gb.js && python3 integrate.py           # rebuild site/index.html (gb.js lists cards held back as text only)
node ../docs/animation-audit/tween-check.js "$(pwd)"   # in-between frames: bone length, floor, end jumps, bodies passing through each other, themselves or the mat (second arg: id regex)
node ../docs/animation-audit/via-search.js "$(pwd)" 4.2-1 5 2   # find via poses for a blend that fails (id, step, stages)
node contacts.js 4.2-0,7.1-1                 # each stated contact, authored vs solved: gap, side, pass/fail
```

`sheet.html` loads `lib.js, data.js, s1.js, s3.js`. Add new section files there and to the `gb.js` source list. A card gets the 3D viewer only when its entry in the section file has poses, every frame passes the engine checks, and it has no `hold: 'reason'` field (set `hold` after a failed visual review).

## Pose format (poses/*.js)

Units are cm, y is up, the mat is y = 0. `Y` = you (blue gi), `P` = partner (white gi).

- Figure: `at` pelvis position, `up` pelvis-to-chest direction, `fwd` belly direction, optional `chest: {up, fwd}`, `head`.
- Limbs `rh lh rf lf`: `to` (hand or ankle target), optional `knee`/`elbow` hint, `pole`, `toe`. A knee hint at y <= 12 places the knee exactly on the mat.
- Targets can be absolute `[x,y,z]` or landmarks on either body: `'P.collarR'`, `['P.pelvis', [right, up, fwd], 'P']` (offset in that body's pelvis frame) or `'L'` (chest frame). Landmarks are listed in `solveFigure` in pose3d.js.
- Steps are deltas merged onto the previous step. `reset: 1` replaces a whole figure. `hl` sets the highlighted limbs, `cam` the camera (`norot: true` stops auto-rotation; `fixed: true` keeps `at`/`dist` exactly, otherwise the camera re-frames the body each step). A step's `cam` carries to later steps until changed.
- `head` is where the head points; `face` (optional) is where the face looks, for "head turned" or "look over your shoulder".
- Play blends steps by rotating joints (pose3d.js `mix`), so bones keep their length; a hand or foot that stays put or slides on the mat is held there by IK.
- Two-person cards: `relax: true` on the technique runs the two-body solver (pose3d.js `relax`). Per step it nudges both bodies' position and orientation, and the targets of limbs touching the partner, to remove overlaps, floor penetration and unmet grips, with a penalty for drifting from the authored pose. `gb.js` bakes the result (`adj` per step) into poses.json. Per-step `relax: { lock: ['P'], wD, wR, wL }` tunes it.
- `cam.auto: true` picks each step's camera by how much of "you" (moving limbs weighted) is visible past the partner, searching ±`span` (75°) around the authored az and preferring to stay near the previous step's view.
- Cards outside Section 1 publish only with `publish: true` on the technique (plus the same gate).
- A step can carry `touch: [...]`, the contacts its text names, which the engine measures. Example: `{ a: 'Y:shinL', b: 'P.kneeR', gap: 3, side: ['P', ['right', 'back']], say: 'your left calf behind their right knee', show: true }`.
  - `a`, `b`: a body segment (`'Y:shinR'`, measured to its surface; names in `SEGS` in pose3d.js), a landmark (`'P.kneeR'`, or with an offset like a target), or `b: 'mat'` (`flat: true` checks the segment's higher end).
  - `gap`: largest surface gap in cm (default 3). `pen`: deepest allowed press-in for body on body (default 5).
  - `side: [frame, dir]`: direction from b to a; `cos` sets how strictly (default 0.3). `align: [frame, dir, cos]`: the a segment lies along a direction. Frames: `'P'`/`'Y'` pelvis, `'PL'`/`'YL'` chest, `'PH'`/`'YH'` head (up = neck to crown, fwd = where the face looks; use it for "under the chin" and "behind the head"), `'W'` world.
  - Unmet contacts are engine warnings, so they block publishing. The relax solver treats them as goals.
  - `show: true` puts that step's close-up on the contact: ringed in red, labelled with `say` under the inset, camera chosen so nothing but the touching parts is in the way. `cam.auto` also weights that contact when picking the view. `view: [az, el]` on the contact sets the close-up's camera direction exactly (default: searched from the main camera's side for the least blocked view); `dist` its distance in cm; `thru: ['Y:hipR-knR', ...]` draws those parts see-through in the close-up (part keys as in `partsAll`). `xray: 'all'` is for a contact sandwiched between the bodies: the whole partner goes see-through (the named part half), and so do your arms.
  - `fade: [groups]` on a shown contact is the clearest close-up: the named groups vanish, everything else stays solid, no glow (`'Y:upper'`, `'P:arms'`, `'P:legR'` ...). `look: [x, y, z]` re-aims it.
- Arms may grip arms, but `check` flags a forearm (minus wrist and hand) or upper arm passing through the other person's arm.
- `exact: true` on a limb puts its knee (or elbow) on the `knee`/`elbow` pin, as near as the upper bone allows, and points the lower bone at `to`. It warns "knee off its mark" when the pin is out of reach. Without it, a pin off the mat only sets the bend direction.
- `textOnly: 'reason'` on a step (not merged into later steps) shows that step as words only on the page; its pose still goes through the engine checks. Use only after review shows the figures cannot carry it.
- A step can carry `via: { Y: {...} }`, a pose (merged onto the previous step) that Play passes through on the way into that step. Use it for rotations of 180° or more, such as a roll, where a direct blend takes a shortcut. Via poses go through the same engine checks. `via` can be a list: Play passes through each in order (a leg that must come off the hip, swing wide, then wrap needs two). Each via adds 0.4 s to the blend.
- `cut: 'reason'` on a step (not merged) makes Play cut into it instead of blending, for a transition where no blend or `via` avoids the bodies passing through each other. Prefer a `via` first. Try `via-search.js` with two stages before settling for a cut.
- `lift: { Y: 'hips' }` (or `'all'`) on a step (not merged) says the body really is off the mat there: a bridge, hips raised for an armbar, a technical lift. Without it the floating check blocks the card.
- `thumb: dir` on an arm (e.g. `rh: { thumb: '+y' }`) draws a thumb stub on the hand pointing that way, with landmark `P.thumbR`/`Y.thumbL`, for steps like "thumb up".
- `solid: [part keys]` on a shown contact keeps those partner parts solid in the close-up (e.g. their whole arm: `['P:shR-elR', 'P:elR-hdR', 'P:hdR-hdR']`); a thumb stays solid with its hand. One close-up per step.

## Lessons learned (read before posing)

- Anchor knees and feet on the mat to world coordinates. Anchoring them to the other body made them swing through the floor when that body moved.
- Only hands and hooks should reference the other body.
- My hand-placed two-body poses (closed guard, side mount, armbar, triangle, omoplata) came out too approximate to study from. The planned fix is a constraint solver: state contacts ("right hand deep in their right collar", "ankles crossed behind their back", "knees on the mat") and let an optimizer adjust both bodies' roots and limbs, with penalties for interpenetration, floor penetration, unmet contacts and drift from the authored guess. Bake the solved keypoints into poses.json.
- Fixed high camera angles that show "you" usually read better than auto-rotation in two-body scenes. The close-up inset only helps when it is not blocked by the partner's body.
- Moves that travel (hip escapes, rolls) need `fixed: true` cameras; a re-framing camera hides the travel.
- Feet given relative to your own pelvis (`LIB.feetFlat`, `supine` defaults) float when the hips lift. Use world coordinates for planted feet.
- The pane's page does not animate while the session window is hidden, and headless Chrome's virtual time starves `requestAnimationFrame`. Test Play in headless Chrome in real time (remote debugging port).
- A break fall must be safe as drawn, not just overlap-free: `via-search.js` takes `goals` (head clear of the mat, feet uncrossed, no floating, arm in front of the back, no sinking, diagonal shoulder-to-hip contact). The forward roll 1.1-3 3->4 uses `{"head":10,"feet":8,"ground":1,"front":6,"side":26,"sink":2,"diag":12}`; each goal is there because a version without it taught something unsafe. Also check by measurement that elbows stay in front of the back.
- Before re-posing a limb a reviewer calls bent or short, measure it: a straight arm pointing at the camera looks bent. Move the camera instead.
- A body on its side needs its spine about 21 cm up at the pelvis and 26 cm at the neck (`at` y 21, `up` [-1, 0.09, 0]), not the 14-15 cm of a body on its back, or the bottom shoulder goes into the mat.
- Direction tokens like `up`/`out` are in the figure's own frame. On your side or upside down, `pole: 'up'` points into the mat; use world tokens (`'+y'`) for elbows and knees there.
- Pick a camera per step that shows the contact the step talks about; render a contact sheet at 2x (`--force-device-scale-factor=2`) and check every frame against its text before publishing.

- Before trusting a contact, look at the step from all around (`sheet.html?az=&el=`): 4.2-1 step 4 passed several reviews from one angle while the clamping hand was inside the crook of their arm.
- Keep one camera side through a card where you can. Play turns the camera the short way round, but a big turn during a pivot hides whether you or the camera moved.

## Status

- Done: Gracie Barra names and versions on all cards; 3D frames for all 8 Fundamentals cards (re-posed and independently reviewed 2026-12-03, see docs/animation-audit.md); Decision map (Flow State data, gi, white to purple).
- Closed guard (2026-12-04): two-body solver and visibility cameras built. 4.1-0 Pulling to the closed guard is published after independent review. The other 8 closed guard cards carry a `hold` reason in data.js. The choke, triangle, kimura and omoplata need rebuilds.
- Named contacts (2026-12-04): `touch`, contact close-ups, arm pass-through check and `exact` knees are in the engine. The scissor sweep, sit-up sweep and armbar state their contacts. As authored, the contacts were badly off (the elbow was 50 cm from the shoulder, the leg was 10 cm off the knee, the leg over the head was on the wrong side). After solving, every contact passes, but the frames still don't read well enough to publish (reasons in each `hold`).
- Readability pass (2026-12-10): contact close-ups now show the partner see-through except the parts at the contact, which stay solid; `ring` (fraction along a) places the ring; `cam.insetLeft` moves a close-up to the left. Mount (`mountY` in data.js) re-posed lower and leaning forward, knees on the mat by their ribs. Scissor sweep split into 6 steps (separate Mount step, text in gb.js). After 4 independent review rounds the scissor and sit-up sweeps still hold: a few frames pass, but static capsule figures hide the hip and shin contacts in steps that need them (reasons in each `hold`).
- Sit-up sweep (2026-12-10): published after 4 independent review rounds (cameras from your left shoulder and their left side, trapped arm posed in the bump, mount knees visible). Scissor sweep still held after 7 rounds: the shin across the belly is sandwiched between the two torsos, which still close-ups cannot show clearly.
- Pendulum sweep and armbar (2026-12-10): pendulum re-staged with contacts; 4 of 5 frames pass after 6 review rounds, but the knee lift in step 4 can't be shown, so it stays held. Armbar checked from 8 angles: the finish pose itself is wrong (right foot points up, their head beside yours), so it needs a re-pose of the folded finish, not a camera change.
- Per-step publishing (2026-12-10): the pendulum sweep is published with step 4 (Kick) in words only; 11 cards animated. The scissor sweep still has three failing steps, so it stays held.
- Armbar (2026-12-11): folded finish re-posed (you perpendicular, head by their left knee, hips outside their right shoulder, right shin across the shoulder blades, left leg over the head, knees pinched around the straight arm). Published after 6 review rounds: steps 1-4 pass; step 5 is words only because the hip raise cannot share the frame with the arm-and-thumb close-up. Play cuts into the pivot (step 3); `via` poses route the feet in steps 2 and 4. 12 cards animated. Evidence: docs/animation-audit/closed-guard/7.1-1-round6.png.
- Blend check (2026-12-13): the two bodies overlapping mid-blend now fails `tween-check.js` and blocks publishing. Six blends on 4.1-0, 4.2-1 and 4.2-2 failed and were fixed with `via` poses found by `via-search.js` (block at the end of data.js); evidence: docs/animation-audit/closed-guard/blends-2026-12-13.png. Re-run the search if one of those steps is re-posed. 16 blends on held cards still fail.
- Own-body check (2026-12-13): a limb (feet included) passing through its own body, or the torso sinking into the mat, mid-blend now blocks publishing too; `tween-check.js` also fails when a head turns 60° further than needed. Fixed with searched `via` poses on 1.1-0, 1.1-1, 1.1-3, 1.2-0, 1.4-0, 1.4-1, 4.1-0, 4.2-1, 4.2-2 and 7.1-1 (blocks at the end of s1.js and data.js). Re-posed stills, independently reviewed: 1.1-1 steps 3-4 (left foot behind the right leg, slap arm flat on the mat) and 1.1-3 steps 3-4 (right arm curved under the chest instead of 24 cm behind the back, chin to the left shoulder, shoulder close-up, one steady camera).
- Closed guard on the mat (2026-12-14): `guardY` lies flat (it had floated 9-17 cm), `guardP` sits on their heels with knees wide. 4.1-0, 4.2-1, 4.2-2 and 7.1-1 were re-posed and re-shot; every shown still and the blends between them were independently reviewed. Evidence: docs/animation-audit/closed-guard/guard-on-mat-2026-12-14.png. Also fixed on the way: 4.1-0 is filmed from the sleeve side, its step 3 knee no longer folds the wrong way and step 5 breaks the posture clearly; 4.2-1 step 4 stands on flat feet with the arm clamped over (not inside) theirs.
- Floating check (2026-12-14): `floats` in pose3d.js. A body on its back must have its shoulders within 4 cm and hips within 6 cm of the mat, unless the step says `lift`. In blends, a torso that rests on the mat in both steps stays within 7 cm of it, and an arm presses no more than 5 cm (or the key poses' own depth) + 2 cm into the other torso, and two crossing arms never swap sides (`armSides`). All of it blocks publishing.
- Sinking check (2026-12-15): `check` fails a still or `via` whose torso, shoulder, hip or head surface is more than 4 cm into the mat (`SINK_MAX`). Both hip escape cards had the bottom shoulder 12 cm in; they were re-posed on their side, the push now drives the hips 46 cm off a foot that stays planted, and both are filmed from the feet. The armbar's step 2 `via` was raised for the same reason. Evidence: docs/animation-audit/hip-escape-on-mat-2026-12-15.png.
- Known gap in still frames (2026-12-14): blends only count depth beyond the two key poses, so overlaps inside a still are not caught by them; `Pose3D.ownStill(sol)` lists a figure's overlaps with itself (worst on a shown step: 3.4 cm, shins on 1.1-3 step 2).
- Scissor sweep (2026-12-16): rebuilt and published after 3 independent review rounds. The old hold was not a camera problem: the hips went out the wrong way, so you faced away from them. Now the hips go out to your right and the shin lies across their belly. New in the engine: `fade` and `look` on a shown contact (close-ups with the named body groups faded out), `relax.wS` (keeps the solver from pressing a torso into the mat), and starting guesses for the partner in `via-search.js`. Evidence: docs/animation-audit/closed-guard/4.2-0-rebuilt-2026-12-16.png. 13 cards animated.
- Review gate (2026-12-18): cards in poses/cards/ publish through poses/reviewed.json after independent review. A published card whose poses change keeps its reviewed version until the change is re-reviewed and accepted (`ACCEPT=7.3-0 node gb.js`); one that starts failing the checks keeps its last good version. Both are reported by gb.js.
- Grips (2026-12-19): a hand within 3 cm of a body part in both steps (the other body, or your own other arm as in a figure four) must stay on it through the blend, within 4 cm of its end-pose gap, unless the step lists it in `regrip`. Widened after review found figure fours and wrist grips coming apart mid-blend on published cards; those keep their reviewed versions until their vias are fixed.
- Rolls and throws (2026-12-18): a blend fails when a body is upside down (pelvis 20 cm or more above the neck) with its head on the mat ("head takes the weight upside down"), unless a key pose itself is a headstand. Found by review on the circle throw and corner reversal, where your own backward roll went over your head. Check a throw's landing with tools/land.js.
- Hidden limbs (2026-12-16): the badge of a named hand or foot that is out of sight is hollow with a dashed line (`limbHidden` in pose3d.js), so it never seems to name the limb in front. tools/look.js lists those frames.
- Speed (2026-12-16): solver results are cached in poses/out/cache/ (keyed by the engine and the poses), and via-search.js drops a bad guess early. Same results, about 3 times faster.
- Decision map (2026-12-16): move names changed to Gracie Barra terms by decision-map/gb_names.py (run after build.py; safe to run twice).
- Coverage (2026-12-19): all 100 drawable cards are animated, every one through independent review (poses/reviewed.json records each batch); tween-check reports 0 failing transitions and warn.js nothing across the page. Section 9 sequences and section 10 rules are text by design; the sequences link to their cards. Words-only steps: 4.2-2 step 4, 7.1-1 step 5, 7.2-2 step 4, 7.5-2 step 4. The 12 cuts that remain were each judged followable by review (camera held, only the named change jumps). Review method and lessons: docs/animation-audit/posing-guide.md.
- Page (2026-12-19): when three.js cannot download, the 3D view says so (not WebGL); card grids shrink to 335 px phones without sideways scroll.
- Tools (2026-12-19): via-search hold goals take `from` as well as `until`; tools/search.js refuses a second search of the same step while one runs, and removes its temp copies even when stopped.
- Polish (2026-12-19, review batch 20): 2.3-0 step 4 knee and toes on the mat; 3.4-1 camera turns under 60 degrees; 7.1-2 step 5 camera 210/15; 6.1-1 seatbelt across the upper chest, not the throat; 7.7-1 roll keeps their head 18 cm or more up; 2.12-0 renamed "Jab to the double leg takedown" and 2.15-0 "Front kick defense with the elbow" to match their checklist lines (the Double leg chain links 2.12-0 as "Jab set-up").
- Next: keep the review gate for every change (a published card keeps its reviewed version and its reviewed words until a re-look and ACCEPT).
- Real photos are not an option here: the cloud workspace could not reach Wikimedia or the Internet Archive, and Gracie Barra's curriculum photos and videos are copyrighted.

## Licences

Decision map data comes from Flow State, BJJ Attack Decision Map, PolyForm Noncommercial License 1.0.0: personal, noncommercial use only. Keep the credit in the page footer.
