#!/usr/bin/env python3
from itertools import combinations,combinations_with_replacement
from collections import defaultdict
import sys,json,time,os
K=6;D=3;N=54;A=list(range(N))
W=[z for z in combinations_with_replacement(range(5),4) if all(1<=3+z[i]-i-1 and 3+z[i]-i<=5 for i in range(4))]
assert len(W)==N
def word(z):
 y=0;w=[]
 for i in z:w.extend([0]*(i-y));w.append(1);y=i
 w.extend([0]*(4-y));return tuple(w)
kind=sys.argv[1]
assert kind in ('bad','prefix')
A=[i for i,z in enumerate(W) if (word(z)[0]!=word(z)[-1] if kind=='bad' else word(z)[0]==0)]
print('Selected labels',A,flush=True)
names={};L=[]
def v(*k):
 if k not in names:names[k]=len(names)+1
 return names[k]
def add(*x):L.append(list(dict.fromkeys(x)))
def live(x):return v('live',x)
def d(e):return v('dir',*e)
def rank(e,k,t):return v('rank',*e,k,t)
def chi(x,y,z):
 p=x,y,z;s=(-1)**sum(p[i]>p[j] for i in range(3) for j in range(i+1,3));return s*v('chi',*sorted(p))
O={}
for x in A:live(x)
# All rank cells, no gate edge or coordinate-time restriction.
for x,y in combinations(A,2):
 opts=[]
 for u,w in ((x,y),(y,x)):
  R=[(i,j) for i,(a,b) in enumerate(zip(W[u],W[w]),1) for j in range(b+1,a+1)]
  if not R:continue
  e=u,w;O[e]=R;dd=d(e);Z=[]
  for i,j in R:
   o=v('option',u,w,i,j);opts.append(o);Z.append(o)
   add(-o,dd)
   add(-o,rank(e,0,i));add(-o,-rank(e,0,i+1))
   add(-o,rank(e,1,j));add(-o,-rank(e,1,j+1))
  add(-dd,*Z)
  add(-dd,live(u));add(-dd,live(w))
  for k in (0,1):
   add(rank(e,k,1));add(-rank(e,k,5))
   for t in range(1,5):add(-rank(e,k,t+1),rank(e,k,t))
 add(-live(x),-live(y),*opts)
 for i,j in combinations(opts,2):add(-i,-j)
print('pair layer',len(names),len(L),'dirs',len(O),flush=True)
ad=defaultdict(list)
for x,y in O:ad[x].append(y)
# Actual forward order and rank monotonic along a left/right turn.
for e in O:
 x,y=e
 for z in ad[y]:
  if z==x:continue
  f=y,z;c=chi(x,y,z)
  if (x,z) in O:add(-d(e),-d(f),d((x,z)))
  else:add(-d(e),-d(f))
  for t in range(1,5):
   add(-d(e),-d(f),-c,-rank(e,0,t),rank(f,0,t+1))
   add(-d(e),-d(f),c,-rank(f,1,t),rank(e,1,t+1))
print('rank layer',len(names),len(L),flush=True)
# Full same-end 3+4 / 4+3 convexity DP, exact potential-path filtering.
def potential(color,m):
 def allowed(e,t):
  return any(t<=(i if color==1 else 5-j)<=4-m+t for i,j in O[e])
 E=[set(e for e in O if allowed(e,t)) for t in range(1,m+1)]
 S={(x,x,y) for x,y in E[0]};P=[S]
 for t in range(1,m):
  S={(p,y,z) for p,x,y in S for z in ad[y] if z not in (p,x,y) and (y,z) in E[t] and (p,z) in O};P.append(S)
 return P,E,{(p,y) for p,x,y in P[-1]}
R={(c,m):potential(c,m) for c in (1,-1) for m in (3,4)}
for (color,m),(P,E,ends) in R.items():
 ends=ends&R[-color,7-m][2]
 good={(p,x,y) for p,x,y in P[-1] if (p,y) in ends};G=[good]
 for t in range(m-2,-1,-1):
  good={(p,x,y) for p,x,y in P[t] if any((p,y,z) in good and z not in (p,x,y) for z in ad[y])};G.append(good)
 G.reverse();F={(p,x,y):d((x,y)) for p,x,y in G[0]}
 for t in range(1,m):
  Z={}
  for p,x,y in sorted(G[t-1]):
   for z in ad[y]:
    q=p,y,z
    if z in (p,x,y) or q not in G[t]:continue
    if q not in Z:Z[q]=v('chain',color,m,t+1,p,y,z)
    add(-F[p,x,y],-d((y,z)),-color*chi(x,y,z),Z[q])
  F=Z
 for (p,x,y),f in F.items():add(-f,v('end',color,m,p,y))
 print('chain',color,m,'ends',len(ends),'vars',len(names),'clauses',len(L),flush=True)
for c in (1,-1):
 for p,y in sorted(R[c,4][2]&R[-c,3][2]):add(-v('end',c,4,p,y),-v('end',-c,3,p,y))
print('full rank',len(names),len(L),flush=True)


# At most b omitted labels, with forward counting implications.
b=3 if kind=='bad' else 4
def F(i,k):return v('hole_count',i,k)
for i in range(len(A)+1):add(F(i,0))
for k in range(1,b+2):add(-F(0,k))
for i,x in enumerate(A,1):
 for k in range(1,b+2):
  add(-F(i-1,k),F(i,k))
  add(-F(i-1,k-1),live(x),F(i,k))
add(-F(len(A),b+1))
with open(sys.argv[2],'w') as f:
 f.write(f"p cnf {len(names)} {len(L)}"+chr(10))
 for c in L:f.write(" ".join(map(str,c))+" 0"+chr(10))
