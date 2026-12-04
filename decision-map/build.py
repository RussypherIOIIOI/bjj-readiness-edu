"""Patch the readiness page: add placement maps and the decision-map view, and inject the map data
generated from the Flow State repo export (repo.json). Usage: build.py index.html repo.json"""
import sys, json, re, collections

page, repo = sys.argv[1], sys.argv[2]
import os
here = os.path.dirname(os.path.abspath(__file__)) + "/"
s = open(page, encoding="utf-8").read()

def rep(old, new, count=1):
    global s
    assert s.count(old) == count, (s.count(old), old[:60])
    s = s.replace(old, new)

if "/*MAP-DATA*/" not in s:  # first run: structural patch
    rep("--ok:#1b7548;", "--leg:#0d6e63; --ok:#1b7548;")
    rep("--ok:#5cc591;", "--leg:#45c4b4; --ok:#5cc591;", 2)
    rep("/* Sequences */", open(here + "css_add.css").read() + "/* Sequences */")
    rep('<div class="eyebrow">Brazilian Jiu-Jitsu · gi · evaluation prep</div>', '<div class="eyebrow">Brazilian Jiu-Jitsu · gi · evaluation prep and attack decisions</div>')
    i = s.index('<p class="lede">'); j = s.index("</p>", i)
    s = s[:i] + '<p class="lede">Two views. <strong>Checklist</strong> is every line of your evaluation sheet in short steps, with placement maps showing where each hand and leg goes. <strong>Decision map</strong> is what to do next from each position, depending on how your partner reacts.' + s[j:]
    rep('    <div class="chips" id="chips"></div>',
        '    <div class="tabs"><button type="button" id="tabC" aria-pressed="true">Checklist</button><button type="button" id="tabM" aria-pressed="false">Decision map</button></div>\n    <div class="chips" id="chips"></div>\n    <div class="chips" id="mapchips" hidden></div>')
    rep('<main class="wrap" id="main"></main>',
        '<main class="wrap" id="main"></main>\n<section class="wrap" id="mapview" hidden>\n  <p class="mapintro">Pick the position you are in. Each card is one attack. Each row is one thing your partner can do and what you do next. Red rows are their mistakes, so punish them. The small coloured bar is the belt level that reaction is typical of. Underlined moves jump to that move\'s own tree.</p>\n  <div id="mapbody"></div>\n</section>')
    # drop the two partner stick-figure samples, keep the solo technical lift
    i = s.index(' "4.1-0": {'); j = s.index("};\nfunction fig(p)")
    s = s[:i].rstrip().rstrip(",") + "\n" + s[j:]
    rep('var KEY = "purple-belt-readiness-v1";', open(here + "js_data.js").read() + 'var KEY = "purple-belt-readiness-v1";')
    rep("        html += '<ol class=\"steps\">'", "        if (PLACE[id]) html += pmHTML(id, t);\n        html += '<ol class=\"steps\">'")
    old = "        html += '<div class=\"key\"><b>Key</b>' + esc(t.k) + '</div>';\n      }\n      html += '</article>';"
    rep(old, "        html += '<div class=\"key\"><b>Key</b>' + esc(t.k) + '</div>';\n        if (CARD2ACT[id]) html += '<button class=\"treelink\" type=\"button\" data-act=\"' + CARD2ACT[id] + '\">If it stalls: open the decision tree</button>';\n      }\n      html += '</article>';")
    rep("refresh();\n</script>", open(here + "js_tail.js").read() + "refresh();\n</script>")
    rep('    <p><strong>Rules sources.</strong>', '    <p><strong>Decision map.</strong> The attack and reaction data comes from Flow State, BJJ Attack Decision Map (V5), filtered to gi techniques from white to purple belt. It is used here under the <a href="https://polyformproject.org/licenses/noncommercial/1.0.0" target="_blank" rel="noopener">PolyForm Noncommercial License 1.0.0</a>, for personal, noncommercial use only.</p>\n    <p><strong>Placement maps.</strong> Eight closed guard techniques have them so far. They show one side only and are a memory aid for where your hands and legs go, so confirm the details with your professor.</p>\n    <p><strong>Rules sources.</strong>')

# ---- decision map data ----
D = json.load(open(repo)); R = D["rows"]; grips = D["grips"]
order = [p["position_name"] for p in D["positions"]]
roots = {p["position_id"]: p["position_name"] for p in D["positions"]}
ok = [r for r in R if str(r.get("gi_no_gi", "")).lower() in ("gi", "both") and r.get("skill_level") in ("White", "Blue", "Purple", "Both")]
CARD = {
 ("Standing / Neutral", "Double leg takedown"): "8.1-2", ("Standing / Neutral", "Guard pull"): "4.1-0", ("Standing / Neutral", "Foot sweep (ko-uchi/ouchi)"): "8.2-2",
 ("Closed guard", "Hip bump sweep"): "4.2-1", ("Closed guard", "Kimura grip"): "7.1-3", ("Closed guard", "Cross-collar choke"): "7.1-0", ("Closed guard", "Armbar from guard"): "7.1-1",
 ("Closed guard", "Triangle"): "7.1-2", ("Closed guard", "Scissor sweep"): "4.2-0", ("Closed guard", "Arm drag"): "6.1-0", ("Closed guard", "Omoplata"): "7.1-4", ("Closed guard", "Omoplata setup"): "7.1-4",
 ("Open guard", "Tripod sweep"): "4.3-0", ("Open guard", "De la Riva guard"): "4.5-0", ("Open guard", "Single-leg X entry"): "7.8-1", ("Open guard", "Lasso guard"): "4.3-2",
 ("Open guard", "Spider guard"): "4.3-1", ("Open guard", "Spider guard control"): "4.3-1", ("Open guard", "Leg drag pass"): "5.5-1", ("Open guard", "Technical stand-up"): "1.2-0",
 ("Half guard bottom", "Dogfight"): "4.4-1", ("Half guard bottom", "Underhook half guard"): "4.4-0",
 ("Top half guard", "Knee cut pass"): "5.3-0", ("Top half guard", "Mount transition"): "5.3-2",
 ("Side control top", "Paper cutter choke"): "7.3-0", ("Side control top", "Kimura grip"): "7.3-2", ("Side control top", "Knee-on-belly transition"): "7.3-1",
 ("Mount top", "Americana"): "7.2-0", ("Mount top", "Cross-collar choke"): "7.2-2", ("Mount top", "Gift wrap"): "6.1-2", ("Mount top", "S-mount to armbar"): "7.2-1",
 ("Back control", "Rear naked choke"): "7.4-0", ("Back control", "Bow-and-arrow choke"): "7.4-1", ("Back control", "Armbar from back"): "7.4-2",
 ("Front headlock", "Anaconda choke"): "7.7-1",
 ("Turtle top", "Clock choke setup"): "7.7-0", ("Turtle top", "Back take from turtle"): "6.1-1",
}
def clean(t):
    t = str(t or "").strip()
    t = re.sub(r"^Partner\s+", "", t)
    return t[:1].upper() + t[1:]
def core(name):
    n = name.lower()
    for suf in (" grip", " from guard", " from back", " setup", " transition", " takedown", " entry", " choke", " sweep", " pass", " control", " guard"):
        n = n.replace(suf, "")
    return n.strip()
by = collections.OrderedDict()
for r in sorted(ok, key=lambda r: (order.index(r["start_position"]) if r["start_position"] in order else 99)):
    by.setdefault(r["start_position"], collections.OrderedDict()).setdefault(r["your_action"], []).append(r)
pos_names = list(by.keys())
index = {}
for pi, (p, acts) in enumerate(by.items()):
    for ai, a in enumerate(acts): index[(p, a)] = f"{pi}-{ai}"
DENY = {"Ankle pick to mount","Smash lasso and pass to side","Smash and clear frames","Smash knee across and pass","Smash deep half and pass","Switch to body triangle or seatbelt","Maintain with body triangle","Finish Americana","Follow to mounted omoplata"}
def target(p, here_action, follow):
    if follow in DENY: return None
    f = follow.lower(); best = None
    for (pp, a), tid in index.items():
        c = core(a)
        if len(c) < 5 or a == here_action and pp == p: continue
        if c in f and (pp == p or len(c) >= 8):
            score = (pp == p, len(c))
            if best is None or score > best[0]: best = (score, tid)
    return best[1] if best else None
out = []
for p, acts in by.items():
    A = []
    for a, rows in acts.items():
        rows = sorted(rows, key=lambda r: (str(r.get("partner_reaction_type") or "") == "mistake", r.get("sort_order") or 0))
        g = []
        for r in rows:
            for t in str(r.get("grip_tags") or "").split(";"):
                n = grips.get(t.strip(), {}).get("grip_name")
                if n and t.strip() != "G-NONE" and n not in g: g.append(n)
        B = []
        for r in rows:
            b = {"r": clean(r["partner_response"]), "f": clean(r["follow_up"]), "s": r.get("skill_level")}
            if str(r.get("partner_reaction_type") or "") == "mistake": b["m"] = 1
            if r.get("key_details"): b["k"] = str(r["key_details"])
            t = target(p, a, b["f"])
            if t: b["t"] = t
            nxt = roots.get(str(r.get("next_node_id") or ""))
            if nxt in pos_names and nxt != p: b["np"] = pos_names.index(nxt)
            B.append(b)
        act = {"a": a, "role": rows[0].get("role") or "", "g": g[:4], "b": B}
        if (p, a) in CARD: act["card"] = CARD[(p, a)]
        A.append(act)
    out.append({"n": p, "acts": A})
blob = json.dumps(out, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
s = re.sub(r"/\*MAP-DATA\*/.*?/\*END-MAP\*/", lambda m: "/*MAP-DATA*/" + blob + "/*END-MAP*/", s, flags=re.S)
open(page, "w", encoding="utf-8").write(s)
print("positions", len(out), "actions", sum(len(p["acts"]) for p in out), "branches", sum(len(a["b"]) for p in out for a in p["acts"]), "linked follow-ups", sum(1 for p in out for a in p["acts"] for b in a["b"] if "t" in b), "map bytes", len(blob), "page bytes", len(s))
for p in out:
    for a in p["acts"]:
        for b in a["b"]:
            if "t" in b:
                pi, ai = map(int, b["t"].split("-")); print("  ", p["n"], "|", a["a"], "|", b["f"], "=>", out[pi]["n"], "/", out[pi]["acts"][ai]["a"])
