#!/usr/bin/env python3
"""Complete G39: GLOBAL-G33, RANK-G36, G37, G38, G39, CLASS4/123-G39 manifests."""
from pathlib import Path
from fractions import Fraction as F
import hashlib,json,runpy,sys
if not __debug__:raise RuntimeError('assertions required')
old=Path(sys.argv[1]).resolve();rank=Path(sys.argv[2]).resolve();g37=Path(sys.argv[3]).resolve();g38=Path(sys.argv[4]).resolve();new=Path(sys.argv[5]).resolve();c4=Path(sys.argv[6]).resolve()
M=json.loads(old.read_bytes());N=json.loads(new.read_bytes());C4=json.loads(c4.read_bytes())
assert hashlib.sha256(old.read_bytes()).hexdigest()==N['old_global_manifest_sha256']
assert hashlib.sha256(c4.read_bytes()).hexdigest()==N['class4_order123_manifest_sha256']
assert M['format']=='C4 positive log-minor exact sparse dual support cover v1'
folder=old.parent;assert hashlib.sha256((folder/'model.py').read_bytes()).hexdigest()==M['model_sha256']
def code(p,M):
 f=p.parent/M['checker']['file'];data=f.read_bytes();assert len(data)==M['checker']['bytes'] and hashlib.sha256(data).hexdigest()==M['checker']['sha256'];return runpy.run_path(str(f))
ns=code(new,N);adaptive=ns['replay_g39'](rank,g37,g38,new,True)
c=code(c4,C4);v=c['replay_class4_rank39'](c4);assert v>ns['log_int'](39)[1]
adaptive[(4,123)]=v;assert len(adaptive)==30 and all(v>ns['log_int'](39)[1]for v in adaptive.values())
sys.path.insert(0,str(folder));a=runpy.run_path(str(folder/'check-global.py'))['audit_class']
sel=list(map(int,sys.argv[7:]))if len(sys.argv)>7 else list(range(7));assert len(sel)==len(set(sel)) and all(0<=cl<7 for cl in sel)
out=[a(M,folder,cl,F(29),F(39),adaptive)for cl in sel]
if sorted(sel)==list(range(7)):
 used={e for x in out for e in x[5]};assert sum(x[0]for x in out)==1057 and used==set(adaptive) and len(used)==30
 print('COMPLETE GLOBAL G39: 1057 exact order cases, 30 strengthened charts, strict g8*>39.')
else:print('PARTIAL CLASSES',sel)
