#!/usr/bin/env python3
"""Full exact chart reduction. Args: new manifest, G33 manifest, class0 manifest, span124 manifest, upper manifest, [--adaptive-only | --coarse-only [classes]]."""
from pathlib import Path
from fractions import Fraction as F
import hashlib,json,runpy,sys
assert __debug__
new,old,c0,s124,upper=(Path(x).resolve()for x in sys.argv[1:6]);N=json.loads(new.read_bytes());M=json.loads(old.read_bytes());C=json.loads(c0.read_bytes());S=json.loads(s124.read_bytes());U=json.loads(upper.read_bytes())
assert N['format']=='C4 global minimizing chart reduction to two exact v1'
for p,k in ((old,'old_global_manifest_sha256'),(c0,'class0_manifest_sha256'),(s124,'span124_manifest_sha256'),(upper,'upper_manifest_sha256')):assert hashlib.sha256(p.read_bytes()).hexdigest()==N[k]
def rd(p,r):
 assert Path(r['file']).name==r['file'];d=(p.parent/r['file']).read_bytes();assert len(d)==r['bytes'] and hashlib.sha256(d).hexdigest()==r['sha256'];return d
def loadcode(p,r):
 rd(p,r);return runpy.run_path(str(p.parent/r['file']))
ns=loadcode(new,N['checker']);G=F(N['threshold']);target=ns['log_int'](G.numerator)[1]-ns['log_int'](G.denominator)[0]
H={(int(c),o)for c,V in N['coarse_holes'].items()for o in V};survivors={tuple(x)for x in N['survivors']};assert len(H)==52 and survivors=={(4,117),(4,123)} and survivors<=H
mode=sys.argv[6]if len(sys.argv)>6 else '--full'
if mode!='--coarse-only':
 A=ns['replay_direct_reduction'](new)
 c=loadcode(c0,C['checker']);A.update(c['replay_class0'](c0))
 k=loadcode(s124,S['checker']);L=[]
 for r in S['leaves']:
  a=json.loads(rd(s124,r));assert len(a)==r['count'];L.extend(a)
 B=json.loads(rd(s124,S['branches']));u=k['span_tree'](4,124,L,B,G);assert str(u)==S['min_log_lower'];A[(4,124)]=u
 assert len(A)==50 and set(A)==H-survivors and all(v>target for v in A.values())
 t=loadcode(upper,U['checker']);oldp=json.loads(rd(upper,U['old_stock']));root=json.loads(rd(upper,U['root']));newp=json.loads(rd(upper,U['upper_stock']));t['verify_physical'](oldp,root,newp)
 assert F(newp['claimed_upper'])==F(U['global_actual_upper'])<G
 print('ADAPTIVE EXCLUSION MATCH',len(A),'repaired charts; actual upper below exclusion threshold',flush=True)
else:A={x:None for x in H-survivors}
# Deliberate survivors merely mark the two coarse holes not claimed excluded.
A.update({x:None for x in survivors})
if mode!='--adaptive-only':
 folder=old.parent;assert hashlib.sha256((folder/'model.py').read_bytes()).hexdigest()==M['model_sha256'];sys.path.insert(0,str(folder));audit=runpy.run_path(str(folder/'check-global.py'))['audit_class']
 sel=list(map(int,sys.argv[7:]))if mode=='--coarse-only' and len(sys.argv)>7 else list(range(7));assert len(sel)==len(set(sel)) and all(0<=c<7 for c in sel)
 O=[audit(M,folder,c,F(29),F(40),A)for c in sel]
 for c,r in zip(sel,O):assert set(r[5])=={x for x in H if x[0]==c}
 if sorted(sel)==list(range(7)):
  assert sum(r[0]for r in O)==1057 and {x for r in O for x in r[5]}==H
  print('COARSE EXCLUSION INCIDENCE MATCH',1057,len(H),'holes with two deliberate survivors',flush=True)
  if mode!='--coarse-only':print('COMPLETE: 1055 necessary charts strictly >39.802; global infimum reduces to class4 orders117 and123.',flush=True)
 else:print('PARTIAL COARSE CLASSES',sel,flush=True)
