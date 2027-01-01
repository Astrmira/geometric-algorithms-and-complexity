#!/usr/bin/env python3
import itertools,json,hashlib,collections,time,sys
from pathlib import Path
from pysat.solvers import Solver
from pysat.card import CardEnc,EncType
T=[]
for m in range(512):
 if all(not(m>>(u*3+c)&1) or all(m>>(i*3+j)&1 for i in range(u+1) for j in range(c+1)) for u in range(3) for c in range(3)):T.append(m)
rect=lambda a,b:sum(1<<(u*3+c) for u in range(a) for c in range(b))
S=[i for i,t in enumerate(T) if not(t&~rect(3,2))];V=[i for i,t in enumerate(T) if not(t&~rect(2,3))];D=sorted(set(S)&set(V));E=sorted(set(range(20))-set(S)-set(V))
SS=[('S',i) for i in S];VV=[('V',i) for i in V];I=[('I',i) for i in D];W=[('W',i) for i in E];MM=[('M',i) for i in D]
pts=SS+VV+I+W+MM;pools=[SS+I+W,VV+I+W,MM+I+W]
def generate(heavy=False,mmin=0,mmax=6):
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
 def atmost(g,L,k):
  nonlocal nv
  L=list(L);k-=sum(x is True for x in L);L=[x for x in L if x is not True and x is not False]
  if k<0:add(g,[]);return
  if k>=len(L):return
  enc=CardEnc.atmost(lits=L,bound=k,top_id=nv,encoding=EncType.seqcounter);nv=max(nv,enc.nv)
  for c in enc.clauses:add(g,c)
 def atleast(g,L,k):
  L=list(L);atmost(g,[neg(x) for x in L],len(L)-k)
 present={i:var(('present',i)) for i in pts}
 atmost('total',list(present.values()),21);atleast('total',list(present.values()),21)
 atmost('outer_count',[present[i] for i in W],mmax);atleast('outer_count',[present[i] for i in W],mmin)
 add('height3',[present[p] for p in MM])
 for d in D:
  add('isolated_exclusive',[-present['I',d],-present['M',d]])
  add('isolated_exclusive',[-present['I',d],-present['S',d]])
  add('isolated_exclusive',[-present['I',d],-present['V',d]])
 def lt(i,j):return T[i[1]]!=T[j[1]] and not(T[j[1]]&~T[i[1]])
 def order(i,j):
  if lt(i,j):return True
  if lt(j,i):return False
  if i==j or i[1]==j[1]:return False
  p=tuple(sorted((i,j)))
  if p not in Q:Q[p]=var(('order',p))
  return Q[p] if i<j else -Q[p]
 def B(i,j):return AND([present[i],present[j],order(i,j)])
 def ori(i,j,k):
  t=tuple(sorted((i,j,k)))
  if t not in O:O[t]=var(('sign',t))
  z=O[t];return -z if ((i>j)+(i>k)+(j>k))%2 else z
 for side,P in enumerate(pools):
  for i,j,k in itertools.permutations(P,3):
   if order(i,j) is False or order(j,k) is False:continue
   add('order_trans',[neg(B(i,j)),neg(B(j,k)),B(i,k)])
  for i,j in itertools.permutations(P,2):
   cond=B(i,j)
   if cond is False or (i,j) in R:continue
   E0=[]
   for z in range(9):
    if (T[i[1]]&~T[j[1]])>>z&1:E0.append((z//3+1,z%3+1,var(('rank',i,j,z))))
   R[i,j]=E0;add('rank_choice',[neg(cond)]+[z[2] for z in E0])
   for u,c,z in E0:add('rank_choice',[-z,cond])
   for a,b in itertools.combinations(E0,2):add('rank_choice',[-a[2],-b[2]])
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
    if len({i[1] for i in t})!=4:continue
    for z in itertools.permutations(t):
     if any(order(i,j) is False for i,j in itertools.combinations(z,2)):continue
     cond=[neg(B(i,j)) for i,j in zip(z,z[1:])];q=[ori(*a) for a in itertools.combinations(z,3)]
     for p in bad:add('signotope',cond+[-a*b for a,b in zip(p,q)])
 print('edges',nv,len(C),flush=True)
 caps={};cups={};mcap={};mcup={}
 for side,P in enumerate(pools):
  L={};H={}
  for i,j in itertools.permutations(P,2):L[i,j,1]=H[i,j,1]=B(i,j)
  for t in (2,3):
   for i,j in itertools.permutations(P,2):
    if B(i,j) is False:L[i,j,t]=H[i,j,t]=False;continue
    L[i,j,t]=AND([B(i,j),OR(AND([L[j,k,t-1],ori(i,j,k)]) for k in P if k!=i and k!=j and L[j,k,t-1] is not False)])
    H[i,j,t]=AND([B(i,j),OR(AND([H[j,k,t-1],-ori(i,j,k)]) for k in P if k!=i and k!=j and H[j,k,t-1] is not False)])
    for u,c,r in R.get((i,j),[]):
     if u<t:add('local_rank_bound',[-r,neg(L[i,j,t])])
     if c<t:add('local_rank_bound',[-r,neg(H[i,j,t])])
  kind='SVM'[side];types=[S,V,D][side]
  occ={d:OR([present[kind,d]]+([present['I',d]] if d in D else [])) for d in types}
  for i in P:
   if i[0]=='W':continue
   m0=T[i[1]];cert=AND([present[i]]+[occ[e] for e in types if not(T[e]&~m0)])
   for z in range(9):
    if not(m0>>z&1):continue
    u=z//3+1;c=z%3+1
    if any(u0>=u and c0>=c and (u0,c0)!=(u,c) and m0>>(3*(u0-1)+c0-1)&1 for u0 in range(1,4) for c0 in range(1,4)):continue
    add('local_ideal_support',[neg(cert)]+[AND([L[i,j,u],H[i,j,c]]) for j in P if i!=j])
  bad=[]
  for w in W:
   outside=OR((H if side==0 else L)[w,j,3] for j in P if j!=w) if side<2 else OR(z for j in P if j!=w for z in (H[w,j,3],L[w,j,3]))
   bad.append(AND([present[w],neg(outside)]))
  atmost('local_rect_capacity',list(occ.values())+bad,10 if side<2 else 6)
  for w in W:
   for d in types:
    q=(kind,d);A=[];A2=[];sgn=-1 if side==0 else 1
    if side==2:
     for sg,target in [(-1,mcap),(1,mcup)]:
      target[w,d]=OR(AND([B(w,i),B(i,j),B(j,q),sg*ori(w,i,j),sg*ori(i,j,q)]) for i,j in itertools.permutations(P,2) if len({w,i,j,q})==4 and B(w,i) is not False and B(i,j) is not False and B(j,q) is not False)
     continue
    for i in P:
     if len({w,i,q})==3 and B(w,i) is not False and B(i,q) is not False:A2.append(AND([B(w,i),B(i,q),sgn*ori(w,i,q)]))
    for i,j in itertools.permutations(P,2):
     if len({w,i,j,q})<4 or B(w,i) is False or B(i,j) is False or B(j,q) is False:continue
     A.append(AND([B(w,i),B(i,j),B(j,q),sgn*ori(w,i,j),sgn*ori(i,j,q)]))
    (caps if side==0 else cups)[w,d,3]=OR(A)
    (caps if side==0 else cups)[w,d,2]=OR(A2)
  print('pool',side,nv,len(C),flush=True)
 for w in W:
  for d in D:add('forbidden_convex7',[neg(caps[w,d,3]),neg(cups[w,d,3])])
 # Actual two-track bridge predicates via local exact selected first ranks.
 from functools import lru_cache
 def coord(i,j,dim):
  return max((z//3+1 if dim==0 else z%3+1 for z in range(9) if (T[i[1]]&~T[j[1]])>>z&1),default=0)
 @lru_cache(None)
 def path2(side,p,d,threshold):
  P=pools[side];q=('SV'[side],d);sgn=-1 if side==0 else 1
  A=[]
  for i in P:
   if len({p,i,q})<3 or (p,i) not in R or B(i,q) is False:continue
   first=OR(r for u,c,r in R[p,i] if (u if side==0 else c)>=threshold)
   A.append(AND([first,B(i,q),sgn*ori(p,i,q)]))
  return OR(A)
 bridges={}
 for s in S:
  for v in V:
   A=[]
   for p in pools[0]:
    for q in pools[1]:
     if p==q:continue
     x=path2(0,p,s,max(1,coord(q,p,0)))
     y=path2(1,q,v,max(1,coord(p,q,1)))
     A.append(AND([x,y]))
   bridges[s,v]=OR(A)
 print('two-track predicates',nv,len(C),flush=True)
 for d in D:
  routes=[]
  for s in S:
   for v in V:
    z=var(('middle_route',d,s,v));routes.append(z)
    for p in [('M',d),('S',s),('V',v)]:add('middle_route',[-z,present[p]])
    if s!=d:add('middle_same_type',[-z,-present['S',d]])
    if v!=d:add('middle_same_type',[-z,-present['V',d]])
    add('middle_two_track7',[-z,neg(bridges[s,v])])
    for w in W:
     add('middle_forbidden7',[-z,neg(caps[w,s,2]),neg(cups[w,v,3])])
     add('middle_forbidden7',[-z,neg(caps[w,s,3]),neg(cups[w,v,2])])
     add('middle_direct7',[-z,neg(caps[w,s,3]),neg(mcup[w,d])])
     add('middle_direct7',[-z,neg(mcap[w,d]),neg(cups[w,v,3])])
  add('middle_nonempty',[-present['M',d]]+routes)
 print('middle routes',nv,len(C),flush=True)
 return nv,C,G,names,present
if __name__=='__main__':
 heavy='heavy' in sys.argv;nums=[int(x) for x in sys.argv[1:] if x.isdigit()];mmin=nums[0] if nums else 0;mmax=nums[1] if len(nums)>1 else 6
 name='central-h3-bridge-optional-%d-%d-%s'%(mmin,mmax,'heavy' if heavy else 'light')
 t=time.time();nv,C,G,L,P=generate(heavy,mmin,mmax);fn=Path(name+'.cnf')
 with fn.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C:print(*c,0,file=f)
 h=hashlib.sha256(fn.read_bytes()).hexdigest()
 print('CNF',nv,len(C),dict(G),h,time.time()-t,flush=True)
 Path(name+'.json').write_text(json.dumps(dict(vars=nv,clauses=len(C),groups=G,sha=h,heavy=heavy,mmin=mmin,mmax=mmax)))
 with Solver(name='cadical300',bootstrap_with=C,with_proof=True) as s:
  ans=s.solve();st=s.accum_stats()
  print('SAT' if ans else 'UNSAT',st,time.time()-t,flush=True)
  if ans:
   model=s.get_model();Path(name+'.model.json').write_text(json.dumps(model));M=set(x for x in model if x>0);print('PRESENT',[i for i in pts if P[i] in M],flush=True)
  else:
   proof=s.get_proof();Path(name+'.drat').write_text('\n'.join(proof)+'\n');print('proof',len(proof),flush=True)
