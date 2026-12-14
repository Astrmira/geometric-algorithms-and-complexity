from fractions import Fraction as F
from pathlib import Path
from hashlib import sha256
from collections import Counter
from math import isqrt
import json,sys
A=Path(sys.argv[1]); J=Path(sys.argv[2]); T=json.load(open(A/'BLOCKERS.json')); C=json.load(open(A/'SITES.json'))
P=[tuple(map(int,v))for v in C['P']]; assert len(set(P))==135
b=J.read_bytes(); assert sha256(b).hexdigest()==T['reference_fast_sha256']
D=json.loads(b.decode().splitlines()[-1]); M={tuple(x['targets'])for x in D['negative']}
assert M=={tuple(x['target'])for x in T['traces']} and len(M)==71
H=json.load(open('OUTSIDE.json')); seen=set(); cap=Counter(); strict_lift=0
def dot(x,y):return sum(a*b for a,b in zip(x,y))
for row in H:
 U=tuple(row['target']);v=row['inside']; Q=row['outside']; w=list(map(F,row['weights']))
 assert U in M-seen and v in U
 assert len(Q)==len(w) and 2<=len(Q)<=4 and len(set(Q))==len(Q) and all(i not in U for i in Q)
 assert min(w)>0 and sum(w)==1
 assert tuple(sum(c*P[i][k]for c,i in zip(w,Q))for k in range(3))==P[v]
 assert sum(c*dot(P[i],P[i])for c,i in zip(w,Q))-dot(P[v],P[v])>0
 strict_lift+=1;seen.add(U);cap[len(w)]+=1
Z=(53,80,107);assert M-seen=={Z}
V=Z+(8,68); x=[tuple(a-b for a,b in zip(P[i],P[V[0]]))for i in V]
def det(v):
 (a,b,c),(d,e,f),(g,h,i)=v;return a*e*i+b*f*g+c*d*h-a*f*h-b*d*i-c*e*g
c=[]
for j in range(5):
 r=x[:j]+x[j+1:];c.append((-1)**j*det([tuple(a-b for a,b in zip(u,r[0]))for u in r[1:]]))
if c[0]>0:c=[-u for u in c]
assert all((q<0 if i<3 else q>0)for i,q in enumerate(c))
assert sum(c)==0 and all(sum(q*p[i]for q,p in zip(c,x))==0 for i in range(3))
C=[[sum(q*p[i]*p[j]for q,p in zip(c,x))for j in range(3)]for i in range(3)]
trace=lambda A:sum(A[i][i]for i in range(3))
t=trace(C);assert t>0
bounds=[]
for i in range(3):
 v=[int(i==j)for j in range(3)]
 for _ in range(3):
  w=[dot(r,v)for r in C];h=dot(v,w);v=w
  if h<=0:continue
  K=[[F(C[a][b])-F(w[a]*w[b],h)for b in range(3)]for a in range(3)]
  z=trace(K);f=sum(u*u for r in K for u in r)
  if f<=z*z:bounds.append(max(0,-z));continue
  rad=2*f-z*z;scale=1<<32;u=isqrt(rad.numerator*scale*scale//rad.denominator)
  upper=F(u+(u*u*rad.denominator!=rad.numerator*scale*scale),scale)
  bounds.append((upper-z)/2)
U=min(bounds);assert t>(1109268**2-1)*U
print('reference_sites',len(P),'missing',len(M),'convex_outside',strict_lift,'support_counts',sorted(cap.items()))
print('remaining exterior trace',Z,'signed support',V,'certified singular condition at least',1109268)
