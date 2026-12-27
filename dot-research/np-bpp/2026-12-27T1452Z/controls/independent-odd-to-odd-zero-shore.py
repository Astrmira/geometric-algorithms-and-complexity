#!/usr/bin/env python3
"""Actual proper cubic low-girth control of conditional odd-to-odd component flips."""
from collections import Counter,deque

def run(M):
 N=4*M;L=list(range(M));B=list(range(M,2*M));P=list(range(2*M,3*M));Q=list(range(3*M,4*M));rows=[]
 for i in range(M):
  rows.extend([(L[i],B[i],P[i]),(L[(i+1)%M],B[i],P[i]),(L[(i+2)%M],B[i],Q[i])])
 for i in range(0,M,3):
  j,k=i+1,i+2;rows.extend([(P[i],Q[j],Q[k]),(Q[i],P[j],Q[k]),(Q[i],Q[j],P[k])])
 assert len(rows)==N and all(len(set(r))==3 for r in rows) and len({tuple(sorted(r)) for r in rows})==N
 assert set(Counter(v for r in rows for v in r).values())=={3}
 y=[int(v>=2*M) for v in range(N)];counts=Counter(sum(y[v] for v in r) for r in rows);assert counts=={1:3*M,3:M}
 # All current ones occur in a count1 row; removal-only odd cannot start.
 assert len({v for r in rows if sum(y[u] for u in r)==1 for v in r if y[v]})==2*M
 Z={v for v in range(N) if not y[v]};H={v:[] for v in Z}
 for r in rows:
  q=[v for v in r if v in Z]
  if q:assert len(q)==2;a,b=q;H[a].append(b);H[b].append(a)
 assert all(len(x)==3 for x in H.values())
 phase={0:0};q=deque([0]);
 while q:
  a=q.popleft()
  for b in H[a]:
   if b in phase:assert phase[a]!=phase[b]
   else:phase[b]=1-phase[a];q.append(b)
 assert len(phase)==2*M
 result=[]
 for shore in (0,1):
  R={v for v in Z if phase[v]==shore};assert len(R)==M
  U=set(range(N))-R;adj={v:[] for v in U}
  for r in rows:
   if set(r)&R:
    assert len(set(r)&R)==1;a,b=[v for v in r if v in U];adj[a].append(b);adj[b].append(a)
  comps=[];cid={}
  for a in U:
   if a in cid:continue
   C=[];q=[a];cid[a]=len(comps)
   while q:
    v=q.pop();C.append(v)
    for u in adj[v]:
     if u not in cid:cid[u]=len(comps);q.append(u)
   comps.append(C)
  eq=[]
  for r in rows:
   if set(r)&R:continue
   bits=0
   for v in r:bits^=1<<cid[v]
   eq.append(bits)
  # Exact GF2 nullspace basis, greedy choose minimum W by conditional expectation.
  piv={};n=len(comps)
  for z in eq:
   while z:
    p=z.bit_length()-1
    if p in piv:z^=piv[p]
    else:piv[p]=z;break
  free=[i for i in range(n) if i not in piv];basis=[]
  for f in free:
   z=1<<f
   for p,row in sorted(piv.items()):
    if (row&z).bit_count()%2:z|=1<<p
   basis.append(z)
  # First-moment exact conditional deterministic choice of all free phase bits.
  forms=[sum(1<<j for j,z in enumerate(basis) if z>>i&1) for i in range(n)];offset=[0]*n;delta=[sum(2*y[v]-1 for v in C) for C in comps]
  assert all(d>=0 for d in delta) and sum(delta)==M
  def gain():return sum(d*((.5 if f else o)) for d,f,o in zip(delta,forms,offset))
  g0=gain();t=0
  for j in range(len(basis)):
   candidates=[]
   for b in (0,1):
    f1=[f&~(1<<j) for f in forms];o1=[o^int(b and f>>j&1) for f,o in zip(forms,offset)]
    val=sum(d*(.5 if f else o) for d,f,o in zip(delta,f1,o1));candidates.append((val,b,f1,o1))
   val,b,forms,offset=max(candidates,key=lambda q:(q[0],-q[1]));t|=b<<j
  z=0
  for j,v in enumerate(basis):
   if t>>j&1:z^=v
  assert all((eqi&z).bit_count()%2==0 for eqi in eq)
  yy=y[:]
  for i,C in enumerate(comps):
   if z>>i&1:
    for v in C:yy[v]^=1
  counts=Counter(sum(yy[v] for v in r) for r in rows);assert set(counts)<={1,3};assert sum(yy)<=sum(y)-g0
  result.append((len(comps),len(basis),g0,counts[3],sum(yy)))
 assert min(x[3] for x in result)<=M//4
 print('M',M,'actual N',N,'initial Q3',M,'two shore results (components,dim,expected gain,Q3,W)',result)
for M in (6,12,30):run(M)
