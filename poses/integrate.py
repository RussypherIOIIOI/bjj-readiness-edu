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
open(page, 'w', encoding='utf-8').write(s)
print('site/index.html rebuilt,', len(s), 'bytes')
