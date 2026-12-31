
from fractions import Fraction as F
from itertools import combinations as C
from math import gcd
import json,sys
D=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'seed.json'))
M=[[227,171,53],[0,79,-22],[0,0,8]];target=set([3136,5152,8336,8720,16516,17152,24592,33281,33296,34817])
P=[tuple(sum(a*b for a,b in zip(row,p))for row in M)for p in D['P']]
n=len(P);ALL=(1<<n)-1
assert M[0][0]*M[1][1]*M[2][2]>0
def mask(J):return sum(1<<i for i in J)
def det(A):
 A=[list(map(F,row))for row in A];d=F(1);n=len(A)
 for i in range(n):
  j=next((j for j in range(i,n)if A[j][i]),None)
  if j is None:return F(0)
  if j!=i:A[i],A[j]=A[j],A[i];d=-d
  a=A[i][i];d*=a
  for j in range(i+1,n):
   v=A[j][i]/a
   for k in range(i+1,n):A[j][k]-=v*A[i][k]
 return d
def solve(A,b):
 d=det(A);assert d
 return [det([[b[i]if k==j else x for k,x in enumerate(row)]for i,row in enumerate(A)])/d for j in range(len(A))]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
H=[dot(p,p)for p in P];R=[(1,*p)for p in P];J4=list(C(range(n),4));J5=list(C(range(n),5))
d4={J:det([R[i]for i in J])for J in J4}
d5={J:sum((-1)**k*d4[J[:k]+J[k+1:]]*H[i]for k,i in enumerate(J))for J in J5}
assert all(d4.values())and all(d5.values())
V={}
for J in J4:
 base=0
 for i in range(n):
  if i in J:continue
  K=tuple(sorted(J+(i,)));d=d5[K]*(-1 if sum(j>i for j in J)%2 else 1)*d4[J]
  if d<0:base|=1<<i
 for k in range(5):
  for S in C(J,k):V.setdefault(base|mask(S),(J,S))
good=bytearray(b'\x01')*(1<<n)
for J in J5:
 q=mask(J);pos=mask(i for k,i in enumerate(J)if (-1)**k*d4[J[:k]+J[k+1:]]>0)
 v=pos if d5[J]>0 else q^pos;s=ALL^q
 while True:
  good[s|v]=0
  if not s:break
  s=(s-1)&(ALL^q)
assert set(V)=={i for i,z in enumerate(good)if z}
T={t for t in V if t.bit_count()==3};safe=[mask(J)for J in J5 if not any(mask(S)in T for S in C(J,3))]
assert target<=T and not set(safe)&set(D['safe']) and len(T)==173 and len(safe)==228
balls=[]
for t in sorted(target):
 J,S=V[t]
 A=[R[i]for i in J];v=solve(A,[-H[i]for i in J]);dv=solve(A,[-1 if i in S else 1 for i in J])
 pw=[H[i]+dot(R[i],v)for i in range(n)];dw=[dot(r,dv)for r in R]
 delta=min([F(1)]+[abs(pw[i])/(2*abs(dw[i]))for i in range(n)if i not in J and dw[i]])
 gamma,*u=[a+delta*b for a,b in zip(v,dv)];c=[-x/2 for x in u];rho=dot(c,c)-gamma
 assert rho>0
 pw2=[sum((F(x)-y)**2 for x,y in zip(p,c))-rho for p in P]
 assert all(x and (x<0)==bool(t>>i&1)for i,x in enumerate(pw2))
 balls.append(dict(mask=t,center=list(map(str,c)),radius_squared=str(rho),min_slack=str(min(map(abs,pw2)))))
cover={str(S):next(t for t in sorted(target)if t&S==t)for S in D['safe']}
print('AFFINE_PHYSICAL',len(d4),len(d5),len(V),sum(m.bit_count()==2 for m in V),len(T),len(safe),len(cover),len(balls))
print('CERT',json.dumps(dict(M=M,P=P,triples=sorted(T),safe5=sorted(safe),old_cover=cover,balls=balls),separators=(',',':')))
