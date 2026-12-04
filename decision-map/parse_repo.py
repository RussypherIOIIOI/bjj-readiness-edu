import sys, re, json, os, glob
root = sys.argv[1]
EXT = {"id":"node_id","parent":"parent_action_id","family":"position_family","action":"your_action","position":"start_position","role":"role","response":"partner_response","followUp":"follow_up","endPosition":"end_position","outcome":"outcome_type","skill":"skill_level","type":"partner_reaction_type","chain":"chain_family","notes":"notes","keyDetails":"key_details","reactionTag":"reaction_tags","gi":"gi_no_gi","priority":"priority","next":"next_node_id","gripTags":"grip_tags","sortOrder":"sort_order"}
def val(v):
    v = v.strip().rstrip(",").strip()
    if v.startswith('"'):
        try: return json.loads(v)
        except Exception: return v.strip('"')
    if v in ("null","undefined"): return None
    try: return float(v) if "." in v else int(v)
    except Exception: return v
def parse(path, ext):
    rows, cur, pend = [], None, None
    for line in open(path, encoding="utf-8"):
        s = line.rstrip("\n")
        if re.match(r'^\s*(reactionRow\()?\{\s*$', s): cur = {}; pend = None; continue
        if cur is None: continue
        if re.match(r'^\s*\}\)?,?\s*$', s):
            if cur: rows.append(cur)
            cur = None; continue
        if pend:
            cur[pend] = val(s); pend = None; continue
        m = re.match(r'^\s*"?(\w+)"?\s*:\s*(.*)$', s)
        if not m: continue
        k, v = m.group(1), m.group(2).strip()
        if ext: k = EXT.get(k, k)
        if v == "": pend = k
        else: cur[k] = val(v)
    if ext:
        for r in rows:
            r.setdefault("gi_no_gi","Both"); r.setdefault("priority","Medium"); r.setdefault("partner_reaction_type","correct"); r.setdefault("grip_tags","G-NONE")
            r["from_node_id"] = r.get("parent_action_id")
    return rows
d = os.path.join(root, "src", "data")
rows = parse(os.path.join(d, "attackingMap.ts"), False)
core = len(rows)
for f in sorted(glob.glob(os.path.join(d, "*ReactionExtensions.ts"))):
    rows += parse(f, True)
grips = {g["grip_id"]: g for g in parse(os.path.join(d, "grips.ts"), False)}
positions = parse(os.path.join(d, "positions.ts"), False)
json.dump({"rows":rows,"grips":grips,"positions":positions}, open(sys.argv[2],"w"))
print("core", core, "total", len(rows), "actions", len({r.get("parent_action_id") or r.get("from_node_id") for r in rows}), "grips", len(grips), "positions", len(positions))
