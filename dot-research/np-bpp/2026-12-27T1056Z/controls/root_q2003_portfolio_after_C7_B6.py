"""Fixed second method activation after the L4 method strictly improved B8→B6 and stalled.
Do not tune parameters. Stop first no certified strict L5 gain.
"""
from pathlib import Path
import json,glob
source=Path('root_q2003_critical_forest_fixed_continuation.py').read_text().split('first=json.load(',1)[0]
ns={'__name__':'fixed_step'};exec(compile(source,'fixed_C3_step','exec'),ns)
control=json.load(open(glob.glob('*plateau-fixed-C7*result.json')[0]));w=control['finalWord'];assert len(control['finalBad'])==6
step=ns['step'];m=ns['m'];history=[]
for _ in range(m+1):
 r=step(w);history.append({k:v for k,v in r.items() if k not in ('word','selected')});w=r['word']
 if r['after']==0 or r['claimed_gain']==0:break
 assert r['after']<r['before']
else:raise AssertionError
print(json.dumps(dict(start_bad=6,final_bad=history[-1]['after'],rounds=len(history),stop='exact' if history[-1]['after']==0 else 'no_positive_certified_tree',trajectory=history,final_word=w)))
