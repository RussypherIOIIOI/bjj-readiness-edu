// Placement map player
document.querySelectorAll(".card").forEach(function(card){
  var p = PLACE[card.dataset.id]; if (!p) return;
  card.classList.add("animated");
  var f = card.querySelector(".pm"), btn = f.querySelector(".play"), n = p.ev.length;
  f._stepping = false; pmShow(card, n - 1);
  function stop(){ f._tok = (f._tok || 0) + 1; f._playing = false; btn.textContent = "Play"; }
  btn.addEventListener("click", function(){
    if (f._playing) { stop(); return; }
    var token = f._tok = (f._tok || 0) + 1, i = 0;
    f._playing = true; f._stepping = true; btn.textContent = "Pause";
    (function tick(){
      if (f._tok !== token) return;
      pmShow(card, i); mark(card, i);
      if (i >= n - 1) { f._playing = false; btn.textContent = "Replay"; return; }
      i++; setTimeout(tick, 2400);
    })();
  });
  card.querySelectorAll("ol.steps li").forEach(function(li, k){
    li.addEventListener("click", function(){ stop(); f._stepping = true; pmShow(card, k); mark(card, k); });
  });
});

// Decision map view
var mapEl = document.getElementById("mapview"), mapChips = document.getElementById("mapchips"), mapBody = document.getElementById("mapbody");
var tabC = document.getElementById("tabC"), tabM = document.getElementById("tabM");
var NAMES = {};
G.forEach(function(sec){ sec.items.forEach(function(it){ it.t.forEach(function(t, i){ NAMES[it.code + "-" + i] = it.code + " " + t.n; }); }); });
var BELT = {White:"#f4f2f7", Blue:"#2d6bd1", Purple:"#6b3aa8"};
function renderPos(pi){
  var pos = MAP[pi], nb = 0, h = "";
  pos.acts.forEach(function(a, ai){
    nb += a.b.length;
    h += '<article class="act" id="act-' + pi + '-' + ai + '"><h4>' + esc(a.a) + '</h4><div class="meta">' +
      (a.role ? '<span>You are: ' + esc(a.role.toLowerCase()) + '</span>' : '') +
      a.g.map(function(g){ return '<span class="grip">' + esc(g) + '</span>'; }).join("") + '</div>' +
      (a.card ? '<button class="treelink" type="button" data-card="' + a.card + '">Steps for ' + esc(NAMES[a.card] || "") + '</button>' : '') +
      a.b.map(function(b){
        return '<div class="br' + (b.m ? " mistake" : "") + '"><div class="if"><small>' + (b.m ? "Their mistake" : "If they") +
          (BELT[b.s] ? '<i class="belt-dot" style="background:' + BELT[b.s] + '" title="' + b.s + ' belt level"></i>' : '') + '</small>' + esc(b.r) + '</div><div class="ar">&rarr;</div><div class="you"><small>You</small>' +
          (b.t ? '<button type="button" data-act="' + b.t + '">' + esc(b.f) + '</button>' : '<b>' + esc(b.f) + '</b>') +
          (b.k ? '<span class="kd">' + esc(b.k) + '</span>' : '') +
          (b.np != null ? '<button type="button" class="next" data-pos="' + b.np + '">Continues in ' + esc(MAP[b.np].n) + '</button>' : '') +
          '</div></div>';
      }).join("") + '</article>';
  });
  mapBody.innerHTML = '<div class="maphead"><h2>' + esc(pos.n) + '</h2><span>' + pos.acts.length + ' attacks, ' + nb + ' reactions</span></div><div class="acts">' + h + '</div>';
  mapChips.querySelectorAll(".chip").forEach(function(c, k){ c.classList.toggle("full", k === pi); });
}
function showView(v, quiet){
  var m = v === "map";
  main.hidden = m; mapEl.hidden = !m; chips.hidden = m; mapChips.hidden = !m; hideBtn.hidden = m;
  tabC.setAttribute("aria-pressed", m ? "false" : "true"); tabM.setAttribute("aria-pressed", m ? "true" : "false");
  if (!quiet) { try { if (location.hash !== (m ? "#map" : "#checklist")) location.hash = m ? "map" : "checklist"; } catch (e) {} }
}
function flash(el){ if (!el) return; el.scrollIntoView({block:"center"}); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
if (MAP) {
  MAP.forEach(function(pos, pi){
    var c = document.createElement("button");
    c.type = "button"; c.className = "chip";
    c.innerHTML = esc(pos.n) + '<span>' + pos.acts.length + '</span>';
    c.addEventListener("click", function(){ renderPos(pi); window.scrollTo(0, mapEl.offsetTop - 60); });
    mapChips.appendChild(c);
  });
  var startPos = 0; MAP.forEach(function(p, i){ if (p.n === "Closed guard") startPos = i; });
  renderPos(startPos);
}
tabC.addEventListener("click", function(){ showView("checklist"); });
tabM.addEventListener("click", function(){ showView("map"); });
document.addEventListener("click", function(e){
  var a = e.target.closest("[data-act]"), c = e.target.closest("[data-card]"), p = e.target.closest("[data-pos]");
  if (a) { var id = a.dataset.act.split("-"); showView("map"); renderPos(+id[0]); flash(document.getElementById("act-" + a.dataset.act)); }
  else if (c) { document.body.classList.remove("hide-done"); hideBtn.setAttribute("aria-pressed", "false"); showView("checklist"); flash(document.querySelector('.card[data-id="' + c.dataset.card + '"]')); }
  else if (p) { showView("map"); renderPos(+p.dataset.pos); window.scrollTo(0, mapEl.offsetTop - 60); }
});
window.addEventListener("hashchange", function(){ if (location.hash === "#map") showView("map", true); else if (location.hash === "#checklist") showView("checklist", true); });
showView(location.hash === "#map" ? "map" : "checklist", true);

