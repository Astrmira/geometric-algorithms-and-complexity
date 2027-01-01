from itertools import combinations
from math import comb,factorial
from pathlib import Path
import json,hashlib
P=Path(__file__).resolve().parent;M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
def feature(K,D):
 U=D+1;V=K-D+1;N=U+V
 F=[]
 for s in range(1,N):
  t=D+s;lo=max(0,s-V,(t-K+2)//2);hi=min(U,s,(t-1)//2)
  assert hi>lo
  F += [(s,r)for r in range(lo+1,hi+1)]
 return F
def gate(K,D,f):
 t=D+f[0];return max(0,min(2,(t-K+1)//2)),max(D,min(D+2,(t+1)//2))
def paths(K,D):
 U=D+1;V=K-D+1;N=U+V;A=[]
 for J in combinations(range(N),U):
  J=set(J);x=0;y=D;P=[x]
  for s in range(N):
   if s in J:x+=1
   else:y+=1
   if not 1<=y-x<=K-1:break
   P.append(x)
  if len(P)==N+1:A.append(P)
 return A
def mul(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return c
def trace(K,D):
 F=feature(K,D);m=len(F);assert m==(D+1)*(K-D+1)-6
 groups=[]
 for f in F:
  z=gate(K,D,f)
  if not groups or groups[-1][0]!=z:groups.append((z,1))
  else:groups[-1]=(z,groups[-1][1]+1)
 assert len(groups)<=5
 a=[1]
 for z,l in groups:a=mul(a,[comb(l-k,k)for k in range(l//2+1)])
 T=sum((-1)**k*x*factorial(m-k)for k,x in enumerate(a))
 assert T>0
 return F,groups,T
n=0
for K in range(6,15):
 for D in range(3,K-2):
  F,G,T=trace(K,D);A=paths(K,D)
  exact=[(s,r)for s in range(1,K+2)for r in range(min(P[s]for P in A)+1,max(P[s]for P in A)+1)]
  assert exact==F
  for (s,r),(t,u)in zip(F,F[1:]):
   assert t in(s,s+1)
   assert len({(a[s]>=r,a[t]>=u)for a in A})<=3
  if K<=8:print(K,D,'features',len(F),'groups',[l for _,l in G],'trace classes',T,flush=True)
  n+=1
for K in range(6,101):
 for D in range(3,K-2):
  F=feature(K,D);assert len(F)==(D+1)*(K-D+1)-6
  z=[gate(K,D,f)for f in F];assert all(a[0]<=b[0] and a[1]<=b[1] for a,b in zip(z,z[1:]))and len(set(z))<=5
print('MATCH: explicit all-path features/nesting in',n,'actual K,D path families; formula through K=100.')
