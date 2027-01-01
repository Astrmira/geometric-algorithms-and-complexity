#!/usr/bin/env python3
from itertools import combinations,combinations_with_replacement,permutations
from collections import defaultdict
import json,sys,time
a=b=4;K=6;D=3
W=[z for z in combinations_with_replacement(range(b+1),a) if all(1<=D+z[i]-i-1 and D+z[i]-i<=K-1 for i in range(a))]
def pverts(z):
 X=[0];Y=[D]
 for i,v in enumerate(z,1):
    while Y[-1]<D+v:X.append(X[-1]);Y.append(Y[-1]+1)
    X.append(X[-1]+1);Y.append(Y[-1])
 while Y[-1]<D+b:X.append(X[-1]);Y.append(Y[-1]+1)
 return list(zip(X,Y))
V=[pverts(z) for z in W]
def opt(x,y):
 O=[]
 for i,(u,v) in enumerate(zip(W[x],W[y]),1):
  for j in range(v+1,u+1):
   for a in range(3):
    for b in range(3,6):
     if not 2<=b-a<=4:continue
     S=[t for t,(X,Y) in enumerate(V[x]) if X==i-1 and a<=X and j+D<=Y<K+a]
     T=[t for t,(X,Y) in enumerate(V[y]) if i<=X<b and Y==D+j-1 and b<=Y]
     if S and T:O.append((x,y,i,j,a,b,min(S),max(S),min(T),max(T)))
 return O
mask=int(sys.argv[1]);A=[i for i in range(54) if mask>>i&1];n=len(A);assert n>=2
O={(x,y):opt(x,y)+opt(y,x) for x,y in combinations(A,2)}
names={};clauses=[]
def v(*k):
 if k not in names:names[k]=len(names)+1
 return names[k]
def add(*L):clauses.append(list(dict.fromkeys(L)))
def ov(e,i):return v('option',*e,i)
def direction(x,y):return v('forward',min(x,y),max(x,y))*(1 if x<y else -1)
def chi(x,y,z):
 p=x,y,z;s=(-1)**sum(p[i]>p[j] for i in range(3) for j in range(i+1,3))
 return s*v('chi',*sorted(p))
def right(o,x,y):
 X,Y,i,j,a,b,*_=o;G=sum(1<<t for t in range(a+1,b+1));return G if (x,y)==(X,Y) else G^63
def typ(o):return v('type',o[0],o[1],o[4],o[5])
for e,R in O.items():
 C=[ov(e,i) for i in range(len(R))];add(*C)
 for x,y in combinations(C,2):add(-x,-y)
 for i,o in enumerate(R):
  add(-ov(e,i),direction(o[0],o[1]));add(-ov(e,i),typ(o))
# all exact local table assignments; use support clauses for third option
for l in open(sys.argv[2]):
 x,y,z,na,nb,nc,*M=map(int,l.split());e,f,g=(x,y),(x,z),(y,z)
 assert (na,nb,nc)==(len(O[e]),len(O[f]),len(O[g]))
 for d in range(2):
  s=chi(x,y,z)*(1 if d else -1)
  for i in range(na):
   for j in range(nb):
    m=M[d*na*nb+i*nb+j]
    add(-ov(e,i),-ov(f,j),-s,*[ov(g,k) for k in range(nc) if m>>k&1])
L0=len(clauses);print('local',len(names),len(clauses),flush=True)
# All proper arcs, exact finite path-language DP.
for g in range(2,6):
 for a in range(6):
  G=sum(1<<((a+j)%6) for j in range(g));F={};ad=defaultdict(list)
  for x,y in O:
   for u,w in ((x,y),(y,x)):
    R=O[x,y];good=[i for i,o in enumerate(R) if right(o,u,w)&~G==0]
    if not good:continue
    f=v('arc',G,u,w);F[u,w]=f;ad[u].append(w)
    for i in range(len(R)):add(-ov((x,y),i),f if i in good else -f)
  step=F.copy()
  for t in range(2,g+1):
   nxt={}
   for (x,y),p in step.items():
    for z in ad[y]:
     if z==x:continue
     q=F[y,z];s=chi(x,y,z)
     if t==g:add(-p,-q,-s)
     else:
      h=nxt.setdefault((y,z),v('arcpath',G,t,y,z));add(-p,-q,-s,h)
   step=nxt
L1=len(clauses);print('arcs',len(names),len(clauses),flush=True)
# 3-signotope on every true projection order.
dirs={(o[0],o[1]) for R in O.values() for o in R}
for Q in combinations(A,4):
 for p in permutations(Q):
  if any((x,y) not in dirs for x,y in combinations(p,2)):continue
  H=[-direction(x,y) for x,y in zip(p,p[1:])]
  T=[chi(*x) for x in combinations(p,3)]
  for i,j,k in combinations(T,3):
   add(*H,-i,j,-k);add(*H,i,-j,k)
L2=len(clauses);print('four',len(names),len(clauses),flush=True)
# same-end 3/4 chains, with static rank support pruning
def potential(d,m):
 def allowed(e,t):
  x,y=e;R=O[min(x,y),max(x,y)]
  return any(o[:2]==(x,y) and t<=(o[2] if d==1 else 5-o[3])<=4-m+t for o in R)
 E=[set(e for e in dirs if allowed(e,t)) for t in range(1,m+1)]
 step={(x,x,y) for x,y in E[0]};L=[step]
 for t in range(1,m):
  step={(p,y,z) for p,x,y in step for z in A if z not in (p,x,y) and (y,z) in E[t] and (p,z) in dirs}
  L.append(step)
 return L,E,{(p,y) for p,x,y in L[-1]}
R={(d,m):potential(d,m) for d in (1,-1) for m in (3,4)}
for (d,m),(L,E,ends) in R.items():
 ends=ends&R[-d,7-m][2]
 good={(p,x,y) for p,x,y in L[-1] if (p,y) in ends};G=[good]
 for t in range(m-2,-1,-1):
  good={(p,x,y) for p,x,y in L[t] if any((p,y,z) in good and z not in (p,x,y) for z in A)};G.append(good)
 G.reverse();flag={(p,x,y):direction(x,y) for p,x,y in G[0]}
 for t in range(1,m):
  nex={}
  for p,x,y in sorted(G[t-1]):
   for z in A:
    q=p,y,z
    if z in (p,x,y) or q not in G[t]:continue
    if q not in nex:nex[q]=v('chain',d,m,t+1,p,y,z)
    add(-flag[p,x,y],-direction(y,z),-d*chi(x,y,z),nex[q])
  flag=nex
 for (p,x,y),f in flag.items():add(-f,v('end',d,m,p,y))
for d in (1,-1):
 for p,z in R[d,4][2]&R[-d,3][2]:add(-v('end',d,4,p,z),-v('end',-d,3,p,z))
L3=len(clauses);print('same-end',len(names),len(clauses),flush=True)


import hashlib
Q=clauses[:L1]+clauses[L2:L3]
with open(sys.argv[3],'w') as f:
 f.write(f"p cnf {len(names)} {len(Q)}\n")
 for c in Q:f.write(" ".join(map(str,c))+" 0\n")
print('DIMACS',len(names),len(Q),hashlib.sha256(open(sys.argv[3],'rb').read()).hexdigest(),flush=True)
