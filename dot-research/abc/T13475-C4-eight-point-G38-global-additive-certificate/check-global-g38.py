#!/usr/bin/env python3
"""Complete G38: GLOBAL-G33, RANK-G36, UPGRADE-G37, G38 manifests."""
from pathlib import Path
from fractions import Fraction as F
import hashlib,json,runpy,sys
if not __debug__:raise RuntimeError('assertions required')
old=Path(sys.argv[1]).resolve();rank=Path(sys.argv[2]).resolve();g37=Path(sys.argv[3]).resolve();new=Path(sys.argv[4]).resolve()
M=json.loads(old.read_bytes());N=json.loads(new.read_bytes())
assert hashlib.sha256(old.read_bytes()).hexdigest()==N['old_global_manifest_sha256']
assert M['format']=='C4 positive log-minor exact sparse dual support cover v1'
folder=old.parent;assert hashlib.sha256((folder/'model.py').read_bytes()).hexdigest()==M['model_sha256']
f=new.parent/N['checker']['file'];data=f.read_bytes();assert len(data)==N['checker']['bytes'] and hashlib.sha256(data).hexdigest()==N['checker']['sha256']
ns=runpy.run_path(str(f));adaptive=ns['replay_g38'](rank,g37,new,True)
assert all(v>ns['log_int'](38)[1]for v in adaptive.values())
sys.path.insert(0,str(folder));a=runpy.run_path(str(folder/'check-global.py'))['audit_class']
sel=list(map(int,sys.argv[5:]))if len(sys.argv)>5 else list(range(7));assert len(sel)==len(set(sel)) and all(0<=cl<7 for cl in sel)
out=[a(M,folder,cl,F(29),F(38),adaptive)for cl in sel]
if sorted(sel)==list(range(7)):
 used={e for x in out for e in x[5]};expected=set(adaptive)-{(0,65),(0,66)}
 assert sum(x[0]for x in out)==1057 and used==expected and len(used)==18
 print('COMPLETE GLOBAL G38: 1057 exact order cases, 18 strengthened charts, strict g8*>38.')
else:print('PARTIAL CLASSES',sel)
