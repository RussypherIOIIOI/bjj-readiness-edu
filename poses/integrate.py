"""Rebuild site/index.html from the engine, viewer, names and poses in this folder.
Run after: node gb.js   (which writes G.gb.json and poses.json)"""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
page = os.path.join(here, '..', 'site', 'index.html')
s = open(page, encoding='utf-8').read()
rd = lambda f: open(os.path.join(here, f), encoding='utf-8').read()
# technique text (Gracie Barra names)
i = s.index('var G = '); j = s.index('var RULES = {')
s = s[:i] + 'var G = ' + rd('G.gb.json') + ';\n\n' + s[j:]
# engine + poses + viewer
poses = rd('poses.json').replace('"norot":true}', '"norot":true,"zoom":0.74}')
i = s.index('/* pose3d.js:'); j = s.index('var KEY = "purple-belt-readiness-v1";')
s = s[:i] + rd('pose3d.js') + '\nvar POSES = ' + poses + ';\n' + rd('viewer.js') + '\n' + s[j:]
# The page must still run: check every inline script with Node before writing it.
import subprocess, tempfile, sys
for k, code in enumerate(re.findall(r'<script>(.*?)</script>', s, re.S)):
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f: f.write(code)
    r = subprocess.run(['node', '--check', f.name], capture_output=True, text=True); os.unlink(f.name)
    if r.returncode: sys.exit('page script ' + str(k) + ' does not parse, page not written:\n' + r.stderr[:1500])
open(page, 'w', encoding='utf-8').write(s)
print('site/index.html rebuilt,', len(s), 'bytes, scripts parse')
