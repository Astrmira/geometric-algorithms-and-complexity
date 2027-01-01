#!/usr/bin/env python3
import json,hashlib
from pathlib import Path
import central_h2_global_rank as G
import central_h2_optional_rank as L
root=Path('replay-h2');root.mkdir(exist_ok=True)
def emit(name,nv,C,expected):
 p=root/(name+'.cnf')
 with p.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C:print(*c,0,file=f)
 h=hashlib.sha256(p.read_bytes()).hexdigest();assert h==expected,(name,h);print('CNF MATCH',name,nv,len(C),h,flush=True)
nv,C,_,_,_=G.generate(False,3,3)
M=json.load(open('central-h2-global-3-3-light.json'))
assert(nv,len(C))==(M['vars'],M['clauses'])
emit('central-h2-global-3-3-light',nv,C,M['sha'])
M=json.load(open('central-h2-optional-residual-4-6.json'))
assert M['complete'] and M['mmin']==4 and M['mmax']==6 and len(M['residual'])==64
assert list(map(tuple,M['pts']))==L.pts
assert len({tuple(r) for r in M['residual']})==64
nv,C,_,_,P=L.generate(True,4,6)
CATS=[]
for mask in M['residual']:
 assert len(mask)==len(L.pts) and all(v in (0,1) for v in mask) and sum(mask)==21
 Q={tuple(p) for p,v in zip(M['pts'],mask) if v}
 m=sum(1<<i for i in G.E if ('W',i) in Q);z=sum(1<<i for i in G.D if ('I',i) in Q)
 ds=sum(1<<i for i in G.S if ('S',i) not in Q and ('I',i) not in Q)
 dv=sum(1<<i for i in G.V if ('V',i) not in Q and ('I',i) not in Q)
 assert 4<=m.bit_count()<=6
 assert all(not(('I',i) in Q and (('S',i) in Q or ('V',i) in Q)) for i in G.D)
 assert m.bit_count()-z.bit_count()-ds.bit_count()-dv.bit_count()==1
 CATS.append((m,z,ds,dv))
 C.append(tuple((-P[i] if i in Q else P[i]) for i in L.pts))
assert len(set(CATS))==64
assert (nv,len(C))==(M['vars'],M['clauses'])
emit('central-h2-optional-residual-4-6',nv,C,M['sha'])
N=json.load(open('central-h2-global-residual-4-6-light.json'));assert list(map(tuple,N['cats']))==CATS
nv,C,_,_,P=G.generate(False,4,6);sel=[]
for m,z,ds,dv in CATS:
 nv+=1;sel.append(nv)
 for i in G.E:C.append((-nv,P['W',i] if m>>i&1 else -P['W',i]))
 for i in G.D:C.append((-nv,P['W',i] if z>>i&1 else -P['W',i]))
 for K,T,miss in [('S',G.S,ds),('V',G.V,dv)]:
  for i in T:
   if miss>>i&1:C.extend([(-nv,-P[K,i]),(-nv,-P['W',i])])
   else:C.append((-nv,P[K,i],P['W',i]))
C.append(tuple(sel))
assert(nv,len(C))==(N['vars'],N['clauses'])
emit('central-h2-global-residual-4-6-light',nv,C,N['sha'])
