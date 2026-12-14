from fractions import Fraction as F
from pathlib import Path
from hashlib import sha256
from itertools import product
from collections import Counter
import json,sys
src=Path(sys.argv[1]); root=Path(sys.argv[2])
S=json.load(open(src/'SITES.json'));P=[tuple(map(int,a))for a in S['P']];D=int(S['D']);Q=json.load(open(src/'BLOCKERS.json'))
J=root.read_bytes();assert sha256(J).hexdigest()==Q['reference_fast_sha256']
M={tuple(v['targets'])for v in json.loads(J.decode().splitlines()[-1])['negative']};assert len(M)==71 and M=={tuple(q['target'])for q in Q['traces']}
T=(0,26,108,134)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(v):
 (a,b,c),(d,e,f),(g,h,i)=v;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
E=[sub(P[i],P[T[0]])for i in T[1:]];W=det(E);assert W
def lambda_(p):
 y=sub(p,P[T[0]])
 part=[F(det(E[:j]+[y]+E[j+1:]),W)for j in range(3)];return [1-sum(part)]+part
O4=tuple(sum(P[i][j]for i in T)for j in range(3))
X=[tuple(4*x-z for x,z in zip(p,O4))for p in P]
L=[lambda_(p)for p in P]
assert all(tuple(sum(c*P[i][j]for c,i in zip(v,T))for j in range(3))==p and sum(v)==1 for p,v in zip(P,L))
B=[tuple(v[j]-v[3]for j in range(3))for v in L]
Z=(0,0,0)
units=[(1,0,0),(0,1,0),(0,0,1)]
def poly(V,U):
 c=[]
 for j in range(5):
  x=[X[i]for k,i in enumerate(V)if k!=j]
  c.append((-1)**j*det([sub(p,x[0])for p in x[1:]]))
 if (c[0]>0)!=(V[0]in U):c=[-z for z in c]
 assert all(z and (z>0)==(i in U)for i,z in zip(V,c))
 assert sum(c)==0 and all(sum(w*X[i][j]for w,i in zip(c,V))==0 for j in range(3))
 A={}
 for i,w in zip(V,c):
  V0={Z:w*sum(z*z for z in X[i])}
  for j in V:
   if j==i:continue
   V1=V0.copy()
   for z,v in V0.items():
    for h,b in zip(units,B[j]):
     k=tuple(a+b for a,b in zip(z,h));V1[k]=V1.get(k,F(0))+b*v
   V0=V1
  for z,v in V0.items():A[z]=A.get(z,F(0))+v
 assert A[Z]>0
 return {k:F(v,A[Z])for k,v in A.items()if v}
records=[(tuple(U['target']),[poly(V,U['target'])for V in U['supports']])for U in Q['traces']]
V=(53,80,107,8,68);records.append((('exterior',53,80,107),[poly(V,(8,68))]))
den=max(sum(map(abs,z))for z in B)
def margins(A):
 return tuple(sum(abs(v)for k,v in A.items()if sum(k)==j)for j in range(1,5))
L=[(i,[margins(p)for p in A])for i,A in records]
def good(r,A):return min(sum(v*r**j for j,v in enumerate(m,1))for m in A)<1

r=F(11,64);assert den==3 and den*r<1
C=[(min(sum(v*r**j for j,v in enumerate(m,1))for m in A),i)for i,A in L]
mx,I=max(C,key=lambda z:z[0])
assert I==(53,80,133) and F(927,1000)<mx<F(928,1000)
T0=(r,r,r)
ds=1+sum(v*w for v,w in zip(B[134],T0));assert ds==F(31,64)
disp=abs(F(X[134][1],4*D)*(1/ds-1));assert disp==F(4851,124)>39
# Check the other 70 exterior convex dependencies using their existing exact sparse data.
U=json.load(open(sys.argv[3]));seen=set()
for a in U:
 T=tuple(a['target']);i=a['inside'];V=a['outside'];q=list(map(F,a['weights']))
 assert T in M-seen and i in T and len(q)==len(V) and len(V)<=4
 assert min(q)>0 and sum(q)==1 and all(j not in T for j in V)
 assert all(sum(v*P[j][h]for v,j in zip(q,V))==P[i][h]for h in range(3))
 seen.add(T)
assert seen==M-{(53,80,107)}
print('strict 3-parameter projective box',r,'site denominator lower',1-den*r)
print('71 interior plus 1 exterior polynomial controls; worst load in (0.927,0.928), target',I)
print('70 additional exterior convex-dependence controls; witness y displacement',disp,'carrier units')
