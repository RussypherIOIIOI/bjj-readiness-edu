// Position library. Figures: 'Y' (you) and 'P' (partner). World: y up, mat at y = 0.
// Local offsets on refs: ['P.pelvis', [right, up, fwd], 'P'] use that figure's pelvis frame; 'L' uses its chest frame.
var LIB = (function () {
  var W = { '+x': [1, 0, 0], '-x': [-1, 0, 0], '+z': [0, 0, 1], '-z': [0, 0, -1], '+y': [0, 1, 0], '-y': [0, -1, 0] };
  function v(d) { return typeof d === 'string' ? W[d] : d; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function rightOf(face) { var f = v(face); return [-f[2], 0, f[0]]; } // cross(face, up) for horizontal face
  function pt(x, z, face, fo, ro, y) { var f = v(face), r = rightOf(face); return [x + f[0] * fo + r[0] * ro, y, z + f[2] * fo + r[2] * ro]; }
  function M(a, b) { return Object.assign({}, a, b || {}); }

  // Standing at (x, z) facing `face`. o.wide, o.stag (lead foot forward: 'R' or 'L'), o.y pelvis height, o.lean
  function stand(x, z, face, o) {
    o = o || {};
    var y = o.y || 95, w = o.wide || 15, st = o.stag || null, f = v(face);
    var up = o.lean ? [f[0] * o.lean, 1, f[2] * o.lean] : '+y';
    var rF = st === 'R' ? 18 : st === 'L' ? -14 : 0, lF = st === 'L' ? 18 : st === 'R' ? -14 : 0;
    return M({ reset: 1, at: [x, y, z], up: up, fwd: face,
      rf: { to: pt(x, z, face, rF, w, 6), toe: face }, lf: { to: pt(x, z, face, lF, -w, 6), toe: face },
      rh: { to: ['@.nb', [16, -26, 24], 'L'] }, lh: { to: ['@.nb', [-16, -26, 24], 'L'] } }, o.extra);
  }
  // Kneeling tall on both knees at (x,z) facing `face` (o.sit 0..1 sits back toward the heels)
  function kneel(x, z, face, o) {
    o = o || {};
    var sit = o.sit || 0, f = v(face);
    var at = [x - f[0] * 22 * sit, 52 - 20 * sit, z - f[2] * 22 * sit];
    return M({ reset: 1, at: at, up: o.up || [f[0] * (o.lean || 0), 1, f[2] * (o.lean || 0)], fwd: face,
      rf: { knee: pt(x, z, face, 4, 16, 8), to: pt(x, z, face, -40, 14, 6), toe: [-f[0], 0, -f[2]] },
      lf: { knee: pt(x, z, face, 4, -16, 8), to: pt(x, z, face, -40, -14, 6), toe: [-f[0], 0, -f[2]] },
      rh: { to: ['@.nb', [16, -26, 24], 'L'] }, lh: { to: ['@.nb', [-16, -26, 24], 'L'] } }, o.extra);
  }
  // On the back, pelvis at (x,z), head toward `head` (world token)
  function supine(x, z, head, o) {
    o = o || {};
    return M({ reset: 1, at: [x, 14, z], up: head, fwd: '+y', head: ['up', 'fwd'],
      rf: { to: ['@.pelvis', [12, -84, 2], 'P'], pole: 'fwd' }, lf: { to: ['@.pelvis', [-12, -84, 2], 'P'], pole: 'fwd' },
      rh: { to: ['@.pelvis', [30, 20, 2], 'P'], pole: 'out' }, lh: { to: ['@.pelvis', [-30, 20, 2], 'P'], pole: 'out' } }, o);
  }
  // Knees bent, feet flat (on the back)
  function feetFlat(o) { return M({ rf: { to: ['@.pelvis', [16, -46, -6], 'P'], pole: 'fwd' }, lf: { to: ['@.pelvis', [-16, -46, -6], 'P'], pole: 'fwd' } }, o); }
  // Helpers for a bottom player lying on the back with pelvis at world (bx, bz), head toward `head`.
  function frameB(head, bp) { var h = v(head), r = [h[2], 0, -h[0]]; bp = bp || [0, 0];
    return { h: h, r: r, P: function (side, along, y) { return [bp[0] + r[0] * side + h[0] * along, y, bp[1] + r[2] * side + h[2] * along]; } }; }
  // Mounted on B. Knees and feet are fixed on the mat.
  function mountOn(B, dir, o, bp) {
    var d = v(dir), F = frameB(dir, bp);
    return M({ reset: 1, at: F.P(0, 16, 42), up: [d[0] * 0.22, 1, d[2] * 0.22], fwd: dir,
      rf: { knee: F.P(-28, 2, 8), to: F.P(-24, -36, 6), toe: [-d[0], 0, -d[2]] },
      lf: { knee: F.P(28, 2, 8), to: F.P(24, -36, 6), toe: [-d[0], 0, -d[2]] },
      rh: { to: [B + '.chest', [-14, 6, 2], 'L'] }, lh: { to: [B + '.chest', [14, 6, 2], 'L'] } }, o);
  }
  // Side mount on B from B's side s (+1 = B's right side). Chest to chest.
  function sideOn(B, head, s, o, bp) {
    var F = frameB(head, bp), h = F.h, Br = F.r;
    var up = [-s * Br[0] + 0.3 * h[0], -0.05, -s * Br[2] + 0.3 * h[2]];
    var nearHip = s > 0 ? 'rf' : 'lf', nearHead = s > 0 ? 'lf' : 'rf', hipArm = s > 0 ? 'rh' : 'lh', headArm = s > 0 ? 'lh' : 'rh';
    var r = { reset: 1, at: F.P(s * 32, 6, 44), up: up, fwd: '-y', head: ['up', 'fwd'] };
    r[nearHip] = { knee: F.P(s * 26, -8, 8), to: F.P(s * 70, -26, 6), toe: 'back' };
    r[nearHead] = { knee: F.P(s * 30, 30, 8), to: F.P(s * 74, 34, 6), toe: 'back' };
    r[headArm] = { to: [B + '.backHead', [0, -4, -4], 'L'] };
    r[hipArm] = { to: F.P(s * 6, -14, 8) };
    return M(r, o);
  }
  // Knee on belly on B from B's side s. Posted foot fixed on the mat.
  function kobOn(B, head, s, o, bp) {
    var F = frameB(head, bp), h = F.h, Br = F.r;
    var fwd = [-s * Br[0] * 0.55 + h[0] * 0.85, 0, -s * Br[2] * 0.55 + h[2] * 0.85];
    var kneeLeg = s > 0 ? 'rf' : 'lf', postLeg = s > 0 ? 'lf' : 'rf';
    var r = { reset: 1, at: F.P(s * 26, 4, 64), up: [fwd[0] * 0.75, 1, fwd[2] * 0.75], fwd: fwd, head: 'up' };
    r[kneeLeg] = { knee: [B + '.belly', [0, 2, 0]], to: F.P(s * 22, -16, 7), toe: 'back' };
    r[postLeg] = { to: F.P(s * 52, 44, 6), pole: ['fwd', 'out'] };
    r.rh = { to: [B + '.collar' + (s > 0 ? 'R' : 'L')] };
    r.lh = { to: [B + '.pants' + (s > 0 ? 'R' : 'L')] };
    return M(r, o);
  }
  return { frameB: frameB, sideOn: sideOn, kobOn: kobOn, v: v, rightOf: rightOf, pt: pt, M: M, stand: stand, kneel: kneel, supine: supine, feetFlat: feetFlat, mountOn: mountOn };
})();
// Replace '@.' with the figure's own id and '#.' with the other figure's id.
function as(who, spec) {
  var other = who === 'Y' ? 'P' : 'Y';
  var s = JSON.stringify(spec).replace(/"@\./g, '"' + who + '.').replace(/"#\./g, '"' + other + '.');
  return JSON.parse(s);
}
// Generic closed guard. Bottom on the back with head toward `head` (world token, horizontal); top kneeling in the guard.
// h = head direction vector, r = bottom's right (cross(+y, h)) = [h.z, 0, -h.x]
function gBottom(head, at, o) {
  var h = LIB.v(head); at = at || [0, 0];
  return Object.assign({ reset: 1, at: [at[0] - h[0] * 16, 26, at[1] - h[2] * 16], up: [h[0], -0.32, h[2]], fwd: '+y', chest: { up: [h[0], 0.3, h[2]] }, head: ['up', 'fwd', 'fwd'],
    rf: { to: ['#.backLo', [9, -2, -4], 'P'], pole: ['fwd', 'out', 'out'] }, lf: { to: ['#.backLo', [-9, -6, -4], 'P'], pole: ['fwd', 'out', 'out'] },
    rh: { to: '#.collarR' }, lh: { to: '#.sleeveR' } }, o || {});
}
function gTop(head, at, o) {
  var h = LIB.v(head), r = [h[2], 0, -h[0]]; at = at || [0, 0];
  var bx = at[0], bz = at[1];
  return Object.assign({ reset: 1, at: [bx - h[0] * 44, 42, bz - h[2] * 44], up: [h[0] * 0.75, 1, h[2] * 0.75], fwd: head,
    rf: { knee: [bx - h[0] * 18 - r[0] * 18, 8, bz - h[2] * 18 - r[2] * 18], to: [bx - h[0] * 60 - r[0] * 14, 6, bz - h[2] * 60 - r[2] * 14], toe: [-h[0], 0, -h[2]] },
    lf: { knee: [bx - h[0] * 18 + r[0] * 18, 8, bz - h[2] * 18 + r[2] * 18], to: [bx - h[0] * 60 + r[0] * 14, 6, bz - h[2] * 60 + r[2] * 14], toe: [-h[0], 0, -h[2]] },
    rh: { to: ['#.ribsL', [0, 8, -2]], pole: ['down', 'out', 'out'] }, lh: { to: ['#.ribsR', [0, 8, 2]], pole: ['down', 'out', 'out'] } }, o || {});
}
