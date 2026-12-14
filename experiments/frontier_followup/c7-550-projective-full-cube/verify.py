from fractions import Fraction as F
from pathlib import Path
from hashlib import sha256
from itertools import product
from collections import Counter
from math import comb,prod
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
den=max(sum(map(abs,z))for z in B);assert den==3
r=F(1,3);box=((-r,r),)*3
ijk=list(product(range(5),repeat=3))
def table(Q):
 return [[[sum(F(comb(k,h)*comb(i,h),comb(4,h))*a**(k-h)*(b-a)**h for h in range(min(i,k)+1))for k in range(5)]for i in range(5)]for a,b in Q]
def min_coeff(P0,H):
 return min(sum(v*H[0][i][k[0]]*H[1][j][k[1]]*H[2][l][k[2]]for k,v in P0.items())for i,j,l in ijk)
H=table(box)
least=(F(10),None)
for T0,A0 in records:
 v=max(min_coeff(p,H)for p in A0);assert v>0,T0
 if v<least[0]:least=(v,T0)
C=json.load(open('COVER.json'));assert len(C)==9
cells=[]; positives=[]; sigs=set()
for z in C:
 Q0=tuple(tuple(map(F,row))for row in z['bounds']);assert len(Q0)==3 and all(-r<=a<b<=r for a,b in Q0)
 V=tuple(z['support']);target=(53,80,107)
 assert len(set(V))==5 and set(target)<set(V)
 U0=set(V)-set(target);P0=poly(V,U0)
 mm=min_coeff(P0,table(Q0));assert mm>0
 positives.append(mm);sigs.add(tuple(sorted(U0)));cells.append(Q0)
for i,x in enumerate(cells):
 for y in cells[i+1:]:assert any(min(b,v)<=max(a,u)for (a,b),(u,v) in zip(x,y))
assert sum(prod(b-a for a,b in x)for x in cells)==(2*r)**3
assert sigs=={(8,68),(26,134)}
# Along the exact family (1/3-eps,1/3-eps,1/3-eps), d(134)=3 eps.
assert B[134]==(-1,-1,-1) and F(X[134][1],4*D)==F(147,4)
# Check the other 70 exterior convex dependencies using their existing exact sparse data.
U=json.load(open(sys.argv[3]));seen=set()
for a in U:
 T=tuple(a['target']);i=a['inside'];V=a['outside'];q=list(map(F,a['weights']))
 assert T in M-seen and i in T and len(q)==len(V) and len(V)<=4
 assert min(q)>0 and sum(q)==1 and all(j not in T for j in V)
 assert all(sum(v*P[j][h]for v,j in zip(q,V))==P[i][h]for h in range(3))
 seen.add(T)
assert seen==M-{(53,80,107)}

print('complete cube +/-1/3, restricted to positive denominators; all 71 interior polynomials strictly positive')
print('least interior coefficient scale bracket',len(str(least[0].numerator))-len(str(least[0].denominator)), 'target',least[1])
print('last exterior: 9 exact closed cube cells; pairwise disjoint interiors and full volume; 2 distinct signed circuits')
print('other 70 exterior convex dependencies; site134 y-displacement (147/4)*(1/(3*epsilon)-1)')
