#!/usr/bin/env python3
import itertools,json,hashlib,collections
from pathlib import Path
from pysat.solvers import Solver
T=[]
for m in range(512):
 if all(not(m>>(u*3+c)&1) or all(m>>(i*3+j)&1 for i in range(u+1) for j in range(c+1)) for u in range(3) for c in range(3)):T.append(m)
rect=lambda a,b:sum(1<<(u*3+c) for u in range(a) for c in range(b))
S=[i for i,t in enumerate(T) if not(t&~rect(3,2))];V=[i for i,t in enumerate(T) if not(t&~rect(2,3))];D=sorted(set(S)&set(V))
cats=[]
for l in open('central_m2.out'):
 if l.startswith('cat '):cats.append(tuple(map(int,l.split()[1:])))
def gen(cat,heavy=True):
 m,missS,missV,*_=cat;W=[('W',i) for i in range(20) if m>>i&1]
 pools=[[('S',i) for i in S if not(missS>>i&1)]+W,[('V',i) for i in V if not(missV>>i&1)]+W]
 nv=0;C=[];R={};O={};Q={};G=collections.Counter();defs={};names={}
 def var(k):
  nonlocal nv
  nv+=1;names[nv]=k;return nv
 def neg(x):return not x if x is True or x is False else -x
 def add(g,L):
  L=list(L)
  if any(x is True for x in L):return
  L=set(x for x in L if x is not False)
  if any(-x in L for x in L):return
  C.append(tuple(sorted(L)));G[g]+=1
 def AND(L):
  L=list(L)
  if any(x is False for x in L):return False
  L=tuple(sorted(set(x for x in L if x is not True)))
  if not L:return True
  if any(-l in L for l in L):return False
  if len(L)==1:return L[0]
  if L in defs:return defs[L]
  z=var(('and',L));defs[L]=z
  for l in L:add('and',[-z,l])
  add('and',[z]+[-l for l in L]);return z
 def OR(L):return neg(AND(neg(x) for x in L))
 def lt(i,j):return T[i[1]]!=T[j[1]] and not(T[j[1]]&~T[i[1]])
 def order(i,j):
  if lt(i,j):return True
  if lt(j,i):return False
  if i==j:return False
  p=tuple(sorted((i,j)))
  if p not in Q:Q[p]=var(('order',p))
  return Q[p] if i<j else -Q[p]
 def ori(i,j,k):
  t=tuple(sorted((i,j,k)))
  if t not in O:O[t]=var(('sign',t))
  z=O[t];return -z if ((i>j)+(i>k)+(j>k))%2 else z
 for P in pools:
  for i,j,k in itertools.permutations(P,3):
   add('order_trans',[neg(order(i,j)),neg(order(j,k)),order(i,k)])
  for i,j in itertools.permutations(P,2):
   cond=order(i,j)
   if cond is False or (i,j) in R:continue
   E=[]
   for z in range(9):
    if (T[i[1]]&~T[j[1]])>>z&1:E.append((z//3+1,z%3+1,var(('rank',i,j,z))))
   R[i,j]=E;add('rank_choice',[neg(cond)]+[z[2] for z in E])
   for u,c,z in E:add('rank_choice',[-z,cond])
   for a,b in itertools.combinations(E,2):add('rank_choice',[-a[2],-b[2]])
  for i,j,k in itertools.permutations(P,3):
   if (i,j) not in R or (j,k) not in R:continue
   q=ori(i,j,k)
   for u,c,a in R[i,j]:
    for u2,c2,b in R[j,k]:
     if u<=u2:add('cup_rank',[-a,-b,-q])
     if c<=c2:add('cap_rank',[-a,-b,q])
  if heavy:
   bad=[z for z in itertools.product((-1,1),repeat=4) if sum(z[i]!=z[i+1] for i in range(3))>1]
   for t in itertools.combinations(P,4):
    for z in itertools.permutations(t):
     if any(order(i,j) is False for i,j in itertools.combinations(z,2)):continue
     cond=[neg(order(i,j)) for i,j in zip(z,z[1:])];q=[ori(*a) for a in itertools.combinations(z,3)]
     for p in bad:add('signotope',cond+[-a*b for a,b in zip(p,q)])
 for side,P in enumerate(pools):
  L={};H={}
  for i,j in itertools.permutations(P,2):L[i,j,1]=H[i,j,1]=order(i,j)
  for t in (2,3):
   for i,j in itertools.permutations(P,2):
    L[i,j,t]=AND([order(i,j),OR(AND([L[j,k,t-1],ori(i,j,k)]) for k in P if k!=i and k!=j)])
    H[i,j,t]=AND([order(i,j),OR(AND([H[j,k,t-1],-ori(i,j,k)]) for k in P if k!=i and k!=j)])
    for u,c,r in R.get((i,j),[]):
     if u<t:add('local_rank_bound',[-r,neg(L[i,j,t])])
     if c<t:add('local_rank_bound',[-r,neg(H[i,j,t])])
  # A full occupied boundary rectangle's physical B-pool local ideals
  # exhaust that lattice by injectivity and pointwise inclusion. With
  # one absent full type M, any present type not a superset of M cannot
  # shift under the inclusion map, since every proper subideal occupied.
  miss=missS if side==0 else missV
  Mtype=T[(miss&-miss).bit_length()-1] if miss else None
  for i in P:
   if i[0]=='W':continue
   m0=T[i[1]]
   if Mtype is not None and not(Mtype&~m0):continue
   for z in range(9):
    if not(m0>>z&1):continue
    u=z//3+1;c=z%3+1
    if any(u0>=u and c0>=c and (u0,c0)!=(u,c) and m0>>(3*(u0-1)+c0-1)&1 for u0 in range(1,4) for c0 in range(1,4)):continue
    add('local_ideal_support',[AND([L[i,j,u],H[i,j,c]]) for j in P if i!=j])
  need=[OR((H if side==0 else L)[w,j,3] for j in P if j!=w) for w in W]
  if miss:add('outer_local_atleast1',need)
  else:
   for l in need:add('outer_local_both',[l])
 # forbid actual cap3/cup3 from same outer W to same small type D.
 for w in W:
  for d in D:
   paths=[]
   for g,P in enumerate(pools):
    q=('SV'[g],d);A=[];sgn=-1 if g==0 else 1
    for i,j in itertools.permutations(P,2):
     if len({w,i,j,q})<4:continue
     A.append(AND([order(w,i),order(i,j),order(j,q),sgn*ori(w,i,j),sgn*ori(i,j,q)]))
    paths.append(OR(A))
   add('forbidden_convex7',[neg(z) for z in paths])
 return nv,C,G,names
if __name__=='__main__':
 import sys
 results=[]
 for z,cat in enumerate(cats):
  if len(sys.argv)>1 and z not in set(map(int,sys.argv[1:])):continue
  nv,C,G,L=gen(cat);fn=Path('central-m2-full-%02d.cnf'%z)
  with fn.open('w') as f:
   print('p cnf',nv,len(C),file=f)
   for c in C:print(*c,0,file=f)
  h=hashlib.sha256(fn.read_bytes()).hexdigest()
  with Solver(name='cadical300',bootstrap_with=C,with_proof=True) as s:
   ans=s.solve();st=s.accum_stats()
   if ans:Path('central-m2-full-%02d.model.json'%z).write_text(json.dumps(s.get_model()))
   else:
    proof=s.get_proof();Path('central-m2-full-%02d.drat'%z).write_text('\n'.join(proof)+'\n')
  R=dict(case=z,category=cat,vars=nv,clauses=len(C),groups=G,sha=h,sat=ans,stats=st)
  print(json.dumps(R),flush=True);results.append(R)
 Path('central-m2-full-result.json').write_text(json.dumps(results,separators=(',',':')))
