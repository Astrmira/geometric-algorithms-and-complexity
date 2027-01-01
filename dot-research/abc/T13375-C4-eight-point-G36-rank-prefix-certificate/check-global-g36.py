#!/usr/bin/env python3
"""Replay rank-prefix local theorem, then the previous global exact corpus.
Usage: python3 -B check-global-g36.py old/manifest.json new/manifest.json [classes...]
The old manifest directory is the complete G33 pack; no previous local adaptive file
is used to certify the upgraded hole. Without class selection every order is covered."""
from pathlib import Path
from fractions import Fraction as F
import hashlib,json,runpy,sys
if not __debug__:raise RuntimeError('assertions required')
old=Path(sys.argv[1]).resolve();rank=Path(sys.argv[2]).resolve()
M=json.loads(old.read_bytes());N=json.loads(rank.read_bytes())
assert hashlib.sha256(old.read_bytes()).hexdigest()==N['old_global_manifest_sha256']
assert M['format']=='C4 positive log-minor exact sparse dual support cover v1'
folder=old.parent;assert hashlib.sha256((folder/'model.py').read_bytes()).hexdigest()==M['model_sha256']
rfile=rank.parent/N['checker']['file'];data=rfile.read_bytes();assert len(data)==N['checker']['bytes'] and hashlib.sha256(data).hexdigest()==N['checker']['sha256']
ns=runpy.run_path(str(rfile));N2,PK,L,B=ns['load_tree'](rank);assert N2==N
count,val=ns['check_tree'](PK,L,B,36);assert str(val)==N['min_log_lower'] and count['weights']==N['counts']['weights']
sys.path.insert(0,str(folder));a=runpy.run_path(str(folder/'check-global.py'))['audit_class']
sel=list(map(int,sys.argv[3:]))if len(sys.argv)>3 else list(range(7));assert len(sel)==len(set(sel)) and all(0<=cl<7 for cl in sel)
# Every non-hole coarse support exceeds log37, even stronger than needed at G36.
out=[a(M,folder,cl,F(29),F(37),{(0,63):val})for cl in sel]
if sorted(sel)==list(range(7)):
 assert sum(x[0]for x in out)==1057 and [e for x in out for e in x[5]]==[(0,63)]
 print('COMPLETE GLOBAL G36: all 1057 necessary order pairs, exact rank-prefix local 278 leaves, g8*>36.')
else:print('PARTIAL COARSE CLASSES',sel)
