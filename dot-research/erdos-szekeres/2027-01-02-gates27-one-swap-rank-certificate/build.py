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
 return [(x,y,i,j,0,3,0,8,0,8) for i,(u,w) in enumerate(zip(W[x],W[y]),1) for j in range(w+1,u+1)]
mask=int(sys.argv[1]);A=[i for i in range(54) if mask>>i&1];n=len(A);assert n==27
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
  add(-ov(e,i),direction(o[0],o[1]))

def ok(a,b,c,s):
 x,y,z=sorted(set(a[:2]+b[:2]+c[:2]))
 A=a[0]==x;B=b[0]==x;C=c[0]==y
 if A==C and A!=B:return False
 for e,f in ((a,b),(a,c),(b,a),(b,c),(c,a),(c,b)):
  if e[1]!=f[0]:continue
  t=e[0],e[1],f[1]
  u=s*(-1)**sum(t[i]>t[j] for i in range(3) for j in range(i+1,3))
  if u>0 and e[2]>=f[2]:return False
  if u<0 and e[3]<=f[3]:return False
 return True
for x,y,z in combinations(A,3):
 e,f,g=(x,y),(x,z),(y,z)
 for d in (-1,1):
  s=chi(x,y,z)*d
  for i,a in enumerate(O[e]):
   for j,b in enumerate(O[f]):
    L=[ov(g,k) for k,c in enumerate(O[g]) if ok(a,b,c,d)]
    add(-ov(e,i),-ov(f,j),-s,*L)
print('rank-local',len(names),len(clauses),flush=True)
dirs={(o[0],o[1]) for R in O.values() for o in R}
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
 for p,z in sorted(R[d,4][2]&R[-d,3][2]):add(-v('end',d,4,p,z),-v('end',-d,3,p,z))
L3=len(clauses);print('same-end',len(names),len(clauses),flush=True)




if __name__=="__main__":
 import hashlib
 with open(sys.argv[2],'w') as f:
  f.write(f"p cnf {len(names)} {len(clauses)}\n")
  for c in clauses:f.write(" ".join(map(str,c))+" 0\n")
 print('DIMACS',len(names),len(clauses),hashlib.sha256(open(sys.argv[2],'rb').read()).hexdigest())
