#!/usr/bin/env python3
"""Append genuine principal-cone local rank witness necessities to the full-M central base.
All actual roles independently B-only; pure S,V,M pools, no isolated proxies needed.
No assumption global full stock except base constraints."""
import pathlib,json,hashlib,collections,functools,itertools
import central_h3_reduced_rank as G
H=lambda b:hashlib.sha256(b).hexdigest()
n0,C0,groups,names,P=G.generate(False,0,6)
orig=f'p cnf {n0} {len(C0)}\n'.encode()+b''.join((' '.join(map(str,c))+' 0\n').encode() for c in C0)
assert H(orig)=='3b46cccd2bbccdceba4b3c41e23d27503eb44a5acd628e764004e18f0b2930d9';del orig,C0
base=pathlib.Path('central-h3-full-middle-m2-light.cnf');raw=base.read_bytes();assert H(raw)=='0c5022f62403fcc97beab5c890073d55763c9b743a006a840aad9c0b7ed13abb';head,body=raw.split(b'\n',1);nv,nc=map(int,head.split()[2:]);assert nv==188497
V={tuple(k):i for i,k in names.items() if k[0]!='and'};F=[];gates={};stats=collections.Counter();N={}
def neg(x):return not x if isinstance(x,bool) else -x
def add(c):
 if any(x is True for x in c):return
 q=tuple(sorted(set(x for x in c if x is not False)))
 if any(-x in q for x in q):return
 F.append(q)
def AND(L):
 global nv
 if any(x is False for x in L):return False
 q=tuple(sorted(set(x for x in L if x is not True)))
 if not q:return True
 if any(-x in q for x in q):return False
 if len(q)==1:return q[0]
 if q in gates:return gates[q]
 nv+=1;v=nv;gates[q]=v;N[v]=q
 for x in q:add([-v,x])
 add([v]+[-x for x in q]);return v
def OR(L):return neg(AND([neg(x) for x in L]))
@functools.cache
def b(i,j):return OR([V['rank',i,j,z] for z in range(9) if ('rank',i,j,z) in V])
def ori(i,j,k):
 q=tuple(sorted((i,j,k)));v=V.get(('sign',q));assert v is not None,(i,j,k)
 return v*(-1 if (int(i>j)+int(i>k)+int(j>k))%2 else 1)
@functools.cache
def path(J,i,j,l,sg,rev):
 e=b(j,i) if rev else b(i,j)
 if e is False or l==1:return e
 R=[]
 for k in J:
  if k in (i,j):continue
  p=path(J,j,k,l-1,sg,rev)
  if p is False:continue
  R.append(AND([p,ori(i,j,k)*sg*(-1 if rev else 1)]))
 return AND([e,OR(R)])
def maximal(t,a,c):return [(u,v) for u in range(1,a+1) for v in range(1,c+1) if (u,v) in t and not any((x,y)!=(u,v) and x>=u and y>=v for x,y in t)]
for pool,a,c in [(G.SS,3,2),(G.VV,2,3),(G.MM,2,2)]:
 for q in pool:
  T=G.T[q[1]];low=tuple(i for i in pool if not(G.T[i[1]]&~T));up=tuple(i for i in pool if not(T&~G.T[i[1]]));
  cells={(u,v) for u in range(1,a+1) for v in range(1,c+1) if T>>(3*(u-1)+v-1)&1}
  for u,v in maximal(cells,a,c):
   z=3*(u-1)+v-1;W=[]
   for j in low:
    if j==q or ('rank',q,j,z) not in V:continue
    W.append(AND([V['rank',q,j,z],path(low,q,j,u,1,False),path(low,q,j,v,-1,False)]))
   add([-P[i] for i in low]+W);stats['outgoing_cones']+=1
  Ic={(u,v) for u in range(1,a+1) for v in range(1,c+1) if (a+1-u,c+1-v) not in cells}
  for u,v in maximal(Ic,a,c):
   W=[AND([path(up,q,j,u,1,True),path(up,q,j,v,-1,True)]) for j in up if j!=q]
   add([-P[i] for i in up]+W);stats['incoming_cones']+=1
out=f'p cnf {nv} {nc+len(F)}\n'.encode()+body+b''.join((' '.join(map(str,c))+' 0\n').encode() for c in F)
p=pathlib.Path('central-h3-full-middle-m2-cones.cnf');
if p.exists():assert p.read_bytes()==out
else:p.write_bytes(out)
meta=dict(vars=nv,clauses=nc+len(F),additional=len(F),gates=len(gates),stats=dict(stats),sha256=H(out));pathlib.Path('central-h3-full-middle-m2-cones.json').write_text(json.dumps(meta,indent=2));print(meta,flush=True)
