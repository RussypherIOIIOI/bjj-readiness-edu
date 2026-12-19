"""Gracie Barra names in the Decision map. Run after build.py: python3 gb_names.py ../site/index.html
Rewrites only names and wording inside MAP; the positions, reactions, answers and links stay as Flow State has them."""
import sys, json, re, os
page = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'site', 'index.html')
RULES = [  # case-insensitive; the first letter keeps the case it had
    (r'side control', 'side mount'), (r'\bhip bump sweep', 'sit-up sweep'), (r'\bhip bump(?= (or|and)\b|$)', 'sit-up sweep'), (r'\bhip bump', 'sit-up'), (r'flower sweep', 'pendulum sweep'), (r'flower/pendulum( sweep)?', 'pendulum sweep'),
    (r'cross-collar', 'cross collar'), (r'technical stand-?up', 'technical lift'), (r'knee[ -]cut', 'knee slice'), (r'knee-on-belly', 'knee on belly'),
    (r'straight ankle lock', 'straight footlock'), (r'bow-and-arrow', 'bow and arrow'), (r'\bd.?arce\b', "D'Arce"), (r'\bshrimp(ing)?\b', 'hip escape'),
    (r'\bguard pull\b', 'pulling guard'), (r'foot sweep \(ko-uchi/ouchi\)', 'inside foot sweep (ko uchi gari) or inside trip (o uchi gari)'),
    (r'(?<!\()\buchi mata\b(?!\))', 'inner thigh throw (uchi mata)'), (r'(?<!straight )(?<!spinning )(?<!belly-down )\barmbar\b', 'straight armbar'),
    (r'\btriangle\b(?! (choke|from|finish|setup|angle|entry|attempt|grip|lock|position))(?<!arm triangle)(?<!body triangle)(?<!leg triangle)', 'triangle choke'),
    (r'\bfrom (guard|back)\b(?= ?$)', lambda m: 'from closed guard' if m.group(1).lower() == 'guard' else 'from the back'),
]
def gb(t):
    for pat, new in RULES:
        def f(m):
            o = new(m) if callable(new) else new
            return o[0].upper() + o[1:] if m.group(0)[0].isupper() else o
        t = re.sub(pat, f, t, flags=re.I)
    return t
def walk(x):
    if isinstance(x, str): return gb(x)
    if isinstance(x, list): return [walk(v) for v in x]
    if isinstance(x, dict): return {k: (v if k in ('card', 't', 's', 'np', 'm') else walk(v)) for k, v in x.items()}
    return x
if __name__ == '__main__':
    s = open(page, encoding='utf-8').read(); a = s.index('/*MAP-DATA*/') + 12
    M, n = json.JSONDecoder().raw_decode(s[a:]); N = walk(M)
    old, new = [], []
    def flat(x, o):
        if isinstance(x, str): o.append(x)
        elif isinstance(x, list): [flat(v, o) for v in x]
        elif isinstance(x, dict): [flat(v, o) for v in x.values()]
    flat(M, old); flat(N, new)
    for p, q in sorted({(p, q) for p, q in zip(old, new) if p != q}): print(p, '->', q)
    assert walk(N) == N, 'not stable when run twice'
    open(page, 'w', encoding='utf-8').write(s[:a] + json.dumps(N, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + s[a + n:])
