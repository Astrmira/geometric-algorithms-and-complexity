#!/usr/bin/env python3
"""Exact finite global G39.5 cover. Arguments: current manifest, original G33 manifest, order117 manifest, [--adaptive-only | --coarse-only [class...]]. Default replays all."""
from pathlib import Path
from fractions import Fraction as F
import hashlib,json,runpy,sys
assert __debug__
new,old,o117=(Path(a).resolve()for a in sys.argv[1:4]);N=json.loads(new.read_bytes());M=json.loads(old.read_bytes());E=json.loads(o117.read_bytes());assert N['format']=='C4 G39.5 compact weighted-rank global upgrade v1'
assert hashlib.sha256(old.read_bytes()).hexdigest()==N['old_global_manifest_sha256']
assert hashlib.sha256(o117.read_bytes()).hexdigest()==N['order117_manifest_sha256']
assert M['format']=='C4 positive log-minor exact sparse dual support cover v1'
def load_code(p,ref):
 f=p.parent/ref['file'];b=f.read_bytes();assert Path(ref['file']).name==ref['file'] and len(b)==ref['bytes'] and hashlib.sha256(b).hexdigest()==ref['sha256'];return runpy.run_path(str(f))
ns=load_code(new,N['checker']);target=ns['log_int'](79)[1]-ns['log_int'](2)[0];H={ (int(c),o)for c,V in N['coarse_holes'].items()for o in V}
mode=sys.argv[4]if len(sys.argv)>4 else '--full'
if mode!='--coarse-only':
 A=ns['replay_g395'](new);c=load_code(o117,E['checker']);p=o117.parent;PK=json.loads(c['read_ref'](p,E['flag_packet']));B=json.loads(c['read_ref'](p,E['branches']));L=[]
 for j,r in enumerate(E['leaves']):
  x=json.loads(c['read_ref'](p,r));assert len(x)==r['count'];L.extend(x);c['replay_part117'](PK,x,j)
 c['replay_coverage']([(3,x)for x in L],B);assert len(L)==79 and sum(len(x[4])for x in L)==22957
 v=min(F(x[-1])for x in L);assert str(v)==E['min_log_lower'];A[(4,117)]=v
 assert len(A)==49 and set(A)==H and all(v>target for v in A.values());print('ADAPTIVE GLOBAL G395 MATCH',len(A),flush=True)
else:
 # Coarse-only deliberately verifies coverage incidence, not adaptive values. Combine with separately successful adaptive-only.
 A={k:None for k in H}
if mode!='--adaptive-only':
 folder=old.parent;assert hashlib.sha256((folder/'model.py').read_bytes()).hexdigest()==M['model_sha256'];sys.path.insert(0,str(folder));audit=runpy.run_path(str(folder/'check-global.py'))['audit_class']
 sel=list(map(int,sys.argv[5:]))if mode=='--coarse-only' and len(sys.argv)>5 else list(range(7));assert len(sel)==len(set(sel)) and all(0<=cl<7 for cl in sel)
 out=[audit(M,folder,cl,F(29),F(40)if cl in (0,2,3,4)else F(79,2),A)for cl in sel]
 for cl,z in zip(sel,out):assert set(z[5])=={a for a in H if a[0]==cl}
 if sorted(sel)==list(range(7)):
  assert sum(x[0]for x in out)==1057 and {e for x in out for e in x[5]}==H
  print('COARSE GLOBAL G395 MATCH',1057,'coarse order cases',len(H),'adaptive charts',flush=True)
  if mode!='--coarse-only':print('COMPLETE GLOBAL G39.5: strict g8* > 79/2.',flush=True)
 else:print('PARTIAL COARSE CLASSES',sel,flush=True)
