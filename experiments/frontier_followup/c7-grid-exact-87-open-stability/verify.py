"""Exact open-stability radius of the C7 net and the lower certificates."""
from fractions import Fraction as F
from pathlib import Path
from itertools import combinations
import base64,gzip,sys
p=Path(__file__).resolve().parent
r=Path(sys.argv[1]) if len(sys.argv)==2 else p.parent
S=[tuple(map(int,l.split())) for l in (r/'c7-int32-621/grid.txt').read_text().splitlines()][:135]
assert len(S)==len(set(S))==135
R=max(abs(x) for u in S for x in u)
G=list(map(int,(r/'c7-grid-strong-net-75/groups.txt').read_text().split()))
A=(103224900,67161949,52438916,51708098,37904453)
counts=[0]*5
U=set()
for i,g in enumerate(G):
 if A[g]>>counts[g]&1: U.add(i)
 counts[g]+=1
assert counts==[27]*5 and len(U)==48
norm=[sum(v*v for v in u) for u in S]
def inverse(M):
 a=[[F(x) for x in row]+[F(i==j) for j in range(4)] for i,row in enumerate(M)]
 for i in range(4):
  k=next(j for j in range(i,4) if a[j][i])
  a[i],a[k]=a[k],a[i]
  d=a[i][i];a[i]=[x/d for x in a[i]]
  for j in range(4):
   if i!=j:
    d=a[j][i];a[j]=[x-d*y for x,y in zip(a[j],a[i])]
 return [row[4:] for row in a]
eps_upper=F(1); subsets=set()
for l in (r/'c7-grid-strong-net-exact-87/FARKAS.txt').read_text().splitlines():
 T=[tuple(map(int,u.split(','))) for u in l.split()]
 assert len(T)==4
 assert all(i in U and j not in U and a>0 and b>0 for i,j,a,b in T)
 M=[[S[j][k]-S[i][k] for i,j,_,_ in T] for k in range(3)]+[[1]*4]
 W=inverse(M); L=[w[3] for w in W]
 assert L==[F(a,b) for _,_,a,b in T] and min(L)>0
 b=[norm[j]-norm[i] for i,j,_,_ in T]
 m=-sum(x*y for x,y in zip(L,b))
 assert m>0
 K=max(sum(abs(x) for x in row) for row in W)
 z=[sum(b[i]*W[i][j] for i in range(4)) for j in range(4)]
 eps_upper=min(eps_upper,1/(16*K),min(L)/(32*K),m/(2*(12*R+6+2*sum(abs(x) for x in z[:3]))))
 subsets.add(tuple(sorted({i for i,_,_,_ in T})))
assert len(subsets)==1006
assert all(any(a in subsets for k in (1,2,3) for a in combinations(u,k)) for u in combinations(sorted(U),3))
print('1006 strictly positive, invertible support systems checked')
eps_lower=F(1); n=0
for f in (r/'c7-grid-strong-net-75/centers.tsv',r/'c7-grid-strong-net-compatibility/cross.tsv.gz.b64',r/'c7-grid-strong-net-compatibility/three-groups.tsv.gz.b64'):
 s=gzip.decompress(base64.b64decode(f.read_bytes())).decode() if f.suffix=='.b64' else f.read_text()
 for l in s.splitlines():
  a,b,c,x,y,z,d,u,v=map(int,l.split())
  T=(a,b,c); C=(x,y,z)
  assert v==2*d*d and d>0
  distances=[2*sum((d*q-w)**2 for q,w in zip(V,C))-u for V in S]
  assert all((m<0)==(i in T) and m for i,m in enumerate(distances))
  D=R+max((abs(j)+d-1)//d for j in C)
  eps_lower=min(eps_lower,F(min(map(abs,distances)),4*d*d*(6*D+3)))
  n+=1
assert n==6793
k=0
while F(1,1<<k)>min(eps_upper,eps_lower):k+=1
print('6793 strict lower-witness margins checked')
print('prior exact 87 size stable for sitewise coordinate errors <= 2^-%d grid units'%k)
