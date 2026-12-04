// Placement maps. The picture is what you see looking at your partner, so their right side is on your left.
// Each step lists what moves: [limb, zone on the partner, words, 1 if the contact is behind their body].
var ZONES = {head:[110,30],nape:[110,54],collarR:[100,74],collarL:[120,74],collarRlow:[103,98],shoulderR:[76,62],shoulderL:[144,62],armpitR:[84,90],armpitL:[136,90],triR:[61,90],triL:[159,90],elbowR:[55,110],elbowL:[165,110],wristR:[50,144],wristL:[170,144],belly:[110,124],hipR:[88,150],hipL:[132,150],backHi:[110,84],backLo:[110,140],kneeR:[84,202],kneeL:[136,202],matL:[26,202],matR:[194,202]};
var TRAY = {LH:[66,243],RH:[92,243],LL:[128,243],RL:[154,243]};
var LIMB = {LH:"L hand",RH:"R hand",LL:"L leg",RL:"R leg"};
var CL = ["LL","backLo","closed around their waist",1], CR = ["RL","backLo","closed around their waist",1];
var PLACE = {
 "4.2-0": {side:"Shown sweeping them to their right.", ev:[
  [["RH","collarR","cross-collar grip, deep in their right collar"],["LH","wristR","their right sleeve"],CL,CR],
  [["RL","belly","shin across their belly, knee tight to your right elbow"]],
  [["LL","kneeR","flat on the mat against their right knee"]],
  [],
  []
 ]},
 "4.2-1": {side:"Shown sweeping them to their right.", ev:[
  [CL,CR],
  [["LH","matL","posted on the mat behind you"],["LL","matL","guard opens, foot on the mat"],["RL","matR","guard opens, foot on the mat"]],
  [["RH","triR","over their right shoulder, clamped above the elbow"]],
  [],
  []
 ]},
 "4.2-2": {side:"Shown sweeping them to their right.", ev:[
  [["LH","wristR","their right sleeve, at the wrist"],["RH","kneeL","cupped under their left knee"],CL,CR],
  [],
  [["LL","matL","swings out wide and down toward the mat"]],
  [["RL","armpitL","drives up into their left armpit"]],
  []
 ]},
 "7.1-0": {side:"Shown with your right hand as the first grip.", ev:[
  [CL,CR],
  [["LH","collarRlow","pulls their right lapel open"],["RH","collarR","deep in their right collar, four fingers inside"]],
  [["LH","collarL","under your right arm into their left collar"]],
  [],
  []
 ]},
 "7.1-1": {side:"Shown attacking their right arm.", ev:[
  [["RH","wristR","cross-grip on their right wrist"],["LH","elbowR","cupped behind their right elbow",1],CL,CR],
  [["LL","hipR","foot on their right hip"]],
  [["RL","backHi","calf high across their back, under the left armpit",1]],
  [["LL","head","over their head, calf across the face"]],
  []
 ]},
 "7.1-2": {side:"Shown with their right arm trapped inside.", ev:[
  [["LH","wristR","their right wrist, pulled in to you"],["RH","wristL","their left wrist, pushed back to their belly"],CL,CR],
  [["RL","nape","over their left shoulder, calf across the back of the neck",1],["LL","armpitR","under their right armpit"]],
  [["LH","shoulderR","grabs your own right shin"],["LL","hipR","foot on their right hip to turn"],["RH","free",""]],
  [["LL","shoulderR","knee hooks over your own right ankle"]],
  [["LH","head","behind their head, pulling it down",1],["RH","head","behind their head, pulling it down",1]]
 ]},
 "7.1-3": {side:"Shown attacking their right arm.", ev:[
  [CL,CR],
  [["LH","wristR","their right wrist, pinned where it posted"]],
  [["RH","triR","over their right shoulder, under the arm, onto your own left wrist"],["LL","matL","guard opens, foot on the mat"],["RL","matR","guard opens, foot on the mat"]],
  [["RL","backHi","across their back to stop the roll",1],["LL","hipR","hooked around their right hip"]],
  []
 ]},
 "7.1-4": {side:"Shown attacking their right arm.", ev:[
  [["LH","wristR","their right sleeve, their hand pushed beside your left hip"],CL,CR],
  [["LL","shoulderR","over their right shoulder and around the arm"],["RL","matR","foot on the mat to help you turn"]],
  [["LL","backHi","shin across their upper back",1]],
  [["LH","hipL","over their back to the far hip",1],["RH","matR","posts on the mat as you sit up"]],
  []
 ]}
};
var MANNEQUIN =
 '<text class="lbl" x="6" y="12">Their right</text><text class="lbl" x="214" y="12" text-anchor="end">Their left</text>' +
 '<line class="floor" x1="8" y1="214" x2="212" y2="214"/>' +
 '<line class="limb" x1="97" y1="152" x2="86" y2="200" stroke-width="22"/><line class="limb" x1="123" y1="152" x2="134" y2="200" stroke-width="22"/>' +
 '<line class="limb" x1="73" y1="66" x2="55" y2="108" stroke-width="15"/><line class="limb" x1="55" y1="108" x2="50" y2="144" stroke-width="13"/>' +
 '<line class="limb" x1="147" y1="66" x2="165" y2="108" stroke-width="15"/><line class="limb" x1="165" y1="108" x2="170" y2="144" stroke-width="13"/>' +
 '<circle class="body" cx="50" cy="152" r="7"/><circle class="body" cx="170" cy="152" r="7"/>' +
 '<line class="limb" x1="110" y1="42" x2="110" y2="58" stroke-width="13"/>' +
 '<path class="body" d="M76 58 Q110 50 144 58 L138 154 L82 154 Z"/>' +
 '<circle class="body" cx="110" cy="30" r="16"/>' +
 '<polyline class="gi" points="98,56 110,102 122,56"/><line class="gi" x1="82" y1="148" x2="138" y2="148" stroke-width="5"/>' +
 '<text class="lbl" x="110" y="228" text-anchor="middle">Not placed yet</text>';
function placeState(p, k){
  var st = {LH:null,RH:null,LL:null,RL:null}, now = {};
  for (var i = 0; i <= k; i++) (p.ev[i] || []).forEach(function(e){ st[e[0]] = e[1] === "free" ? null : e; if (i === k) now[e[0]] = 1; });
  return {st:st, now:now};
}
function pmHTML(id, t){
  var p = PLACE[id], L = ["LH","RH","LL","RL"];
  return '<figure class="pm"><svg viewBox="0 0 220 258" role="img" aria-label="Placement map for ' + esc(t.n) + ': where each of your hands and legs goes on your partner">' + MANNEQUIN +
    L.map(function(l){ var h = l[1] === "H"; return '<g class="mk ' + (h ? "hand" : "leg") + '" data-l="' + l + '">' + (h ? '<circle r="10.5"/>' : '<rect x="-10" y="-10" width="20" height="20" rx="4"/>') + '<text dy="4" text-anchor="middle">' + l[0] + '</text></g>'; }).join("") +
    '</svg><ul class="pl">' + L.map(function(l){ return '<li data-l="' + l + '"><i class="' + (l[1] === "H" ? "hand" : "leg") + '"></i><b>' + LIMB[l] + '</b><span></span></li>'; }).join("") +
    '</ul><figcaption><button class="play" type="button">Play</button><span>' + esc(p.side) + ' Mirror it for the other side. A dashed outline means the contact is behind their body. Tap a step to see the placement at that moment.</span></figcaption></figure>';
}
function pmShow(card, k){
  var p = PLACE[card.dataset.id], f = card.querySelector(".pm"), s = placeState(p, k), byZone = {}, L = ["LH","RH","LL","RL"];
  L.forEach(function(l){ var e = s.st[l]; if (e) (byZone[e[1]] = byZone[e[1]] || []).push(l); });
  L.forEach(function(l){
    var e = s.st[l], g = f.querySelector('.mk[data-l="' + l + '"]'), li = f.querySelector('.pl li[data-l="' + l + '"]'), xy = TRAY[l];
    if (e) { var z = ZONES[e[1]], grp = byZone[e[1]]; xy = [z[0] + (grp.indexOf(l) - (grp.length - 1) / 2) * 23, z[1]]; }
    var now = !!s.now[l] && !!f._stepping;
    g.style.transform = "translate(" + xy[0] + "px," + xy[1] + "px)";
    g.classList.toggle("parked", !e); g.classList.toggle("behind", !!(e && e[3])); g.classList.toggle("now", now && !!e);
    li.classList.toggle("parked", !e); li.classList.toggle("now", now);
    li.querySelector("span").textContent = e ? e[2] : (s.now[l] ? "lets go" : "free");
  });
}

// Decision map data, generated from the Flow State attack map (gi, white to purple belt).
var MAP = /*MAP-DATA*/null/*END-MAP*/;
var CARD2ACT = {};
(MAP || []).forEach(function(pos, pi){ pos.acts.forEach(function(a, ai){ if (a.card && !CARD2ACT[a.card]) CARD2ACT[a.card] = pi + "-" + ai; }); });

