#!/usr/bin/env python3
"""Complete global G37 replay: old-global/manifest, old-rank/manifest, new/manifest."""
from pathlib import Path
from fractions import Fraction as F
import hashlib,json,runpy,sys
if not __debug__:raise RuntimeError('assertions required')
old=Path(sys.argv[1]).resolve();rank=Path(sys.argv[2]).resolve();new=Path(sys.argv[3]).resolve()
M=json.loads(old.read_bytes());N=json.loads(new.read_bytes())
assert hashlib.sha256(old.read_bytes()).hexdigest()==N['old_global_manifest_sha256']
assert M['format']=='C4 positive log-minor exact sparse dual support cover v1'
folder=old.parent;assert hashlib.sha256((folder/'model.py').read_bytes()).hexdigest()==M['model_sha256']
f=new.parent/N['checker']['file'];b=f.read_bytes();assert len(b)==N['checker']['bytes'] and hashlib.sha256(b).hexdigest()==N['checker']['sha256']
ns=runpy.run_path(str(f));v=ns['replay_upgraded'](rank,new,True);assert v>ns['log_int'](37)[1]
sys.path.insert(0,str(folder));a=runpy.run_path(str(folder/'check-global.py'))['audit_class']
sel=list(map(int,sys.argv[4:]))if len(sys.argv)>4 else list(range(7));assert len(sel)==len(set(sel)) and all(0<=cl<7 for cl in sel)
out=[a(M,folder,cl,F(29),F(37),{(0,63):v})for cl in sel]
if sorted(sel)==list(range(7)):
 assert sum(x[0]for x in out)==1057 and [e for x in out for e in x[5]]==[(0,63)]
 print('COMPLETE GLOBAL G37: all 1057 necessary orders with exact rational lower bounds; g8*>37.')
else:print('PARTIAL COARSE CLASSES',sel)
