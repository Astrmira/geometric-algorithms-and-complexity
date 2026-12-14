import contextlib,io,runpy,sys
from collections import defaultdict
from pathlib import Path
p=Path(sys.argv[1]).resolve()
sys.path.insert(0,str(p))
with contextlib.redirect_stdout(io.StringIO()):
    runpy.run_path(str(p/'check.py'))
from common import hard_blocks
families=defaultdict(list)
for k,other,edges in hard_blocks():
    v={a for e in edges for a in e}
    assert len(v)==9
    families[k].append(v)
for k,F in families.items():
    assert len(F)==9 and len(set.union(*F))==81
assert len(families)==3
ori=lambda g:(2054+16*g+10*min(g,9))//4
eul=lambda g:(2054+8*g+10*min(g,9))//4
assert (ori(0),ori(5),ori(6))==(513,546,552)
assert (eul(0),eul(8),eul(9))==(513,549,554)
print('27 subdivisions in 3 vertex-disjoint families; 550 forces orientable genus ≥6 / Euler genus ≥9')
