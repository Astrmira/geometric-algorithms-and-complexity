from fractions import Fraction as F
from itertools import combinations
from math import lcm
from random import Random
from pathlib import Path
from geometry import types,physical,verify,orient,cr,ins,circle
import json,hashlib
P=Path(__file__).resolve().parent

def random_tree(h,rng,n):
 # Generate true arbitrary balanced split angles in one generic outer type.
 def walk(H,d,n):
  if n==1:return None
  k=d+6;ps=[]
  for p in range(k):
   f=2*p;G=[i for i,a in enumerate(H)if cr(f,ins(a,p))<0]
   if len(G)==3 and 0 not in G and 3 in G:ps.append(p)
  assert ps;p=rng.choice(ps);H1=tuple(ins(a,p)for a in H);m=rng.randrange(1,n);return(p,walk(H1,d+1,m),walk(H1,d+1,n-m))
 return walk(h,0,n)

def masks(H,Q):
 R={};A=[]
 for i,j in combinations(range(len(Q)),2):
  a,b=(Q[i],Q[j])if Q[i][0]<Q[j][0]else(Q[j],Q[i]);s=F(b[1]-a[1],b[0]-a[0]);G=tuple(k for k in range(6)if orient(a,b,H[k])<0);assert G in ((1,2,3),(2,3,4),(3,4,5));A.append((s,G[0]-1));R[i,j]=tuple(orient(Q[i],Q[j],H[k])for k in range(6))
 return R,A

def target(H,Q):
 s,A=masks(H,Q);A.sort();assert all(a[1]<=b[1]for a,b in zip(A,A[1:]))
 gaps=[]
 for g in range(3):
  lo=max((x for x,k in A if k<=g),default=F(0));hi=min((x for x,k in A if k>g),default=F(2));assert lo<hi;gaps.extend([(lo,hi)]*2)
 def slope(t):return 2*t/(1-t*t)
 for k in range(4,100):
  B=1<<k;last=0;D=[];ok=True
  for lo,hi in gaps:
   a,b=last+1,B//2
   while a<b:
    m=(a+b)//2
    if slope(F(m,B))>lo:b=m
    else:a=m+1
   t=F(a,B)
   if a<=last or t>=F(1,2)or not lo<slope(t)<hi:ok=False;break
   D.append(t);last=a
  if ok:break
 else:raise RuntimeError('no exact angle gap')
 C=[circle(t)for t in D];h=[C[4],tuple(-x for x in C[0]),tuple(-x for x in C[2]),tuple(-x for x in C[5]),C[1],C[3]];m=lcm(*(u.denominator for a in h for u in a));HH=[tuple(int(m*u)for u in a)for a in h]
 R=100*(max(abs(x)for p in Q+HH for x in p)+1)**2
 for _ in range(100):
  Z=[tuple(R*x for x in a)for a in HH]
  # exact true outer sides and exact actual pair/H mask preservation.
  if all(orient(Z[i],Z[(i+1)%6],q)>0 for i in range(6)for q in Q) and all(tuple(orient(Q[i],Q[j],Z[k])for k in range(6))==s[i,j]for i,j in combinations(range(len(Q)),2)):return Z
  R*=2
 raise RuntimeError('outer scale failed')

def hull(Q):
 A=sorted(Q)
 if len(A)<=1:return A
 def chain(A):
  R=[]
  for x in A:
   while len(R)>=2 and orient(R[-2],R[-1],x)<0:R.pop()
   R.append(x)
  return R
 return chain(A)[:-1]+chain(A[::-1])[:-1]
if __name__=='__main__':
 M=json.loads((P/'manifest.json').read_text());
 for k,v in M['files'].items():
  b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
 rng=Random(81088);tot={'types':0,'stocks':0,'subsets':0,'actual_pair_H_signs':0,'changed_two_H_signs':0,'no_seven_original':0}
 for m,b,h in types():
  # Some retained H types might have no balanced sector; determine exactly.
  A=[p for p in range(6)if (G:=[i for i,a in enumerate(h)if cr(2*p,ins(a,p))<0]) and len(G)==3 and 0 not in G and 3 in G]
  if not A:continue
  tot['types']+=1
  for n in (4,6,8):
   T=random_tree(h,rng,n);X,_=physical(T,h);H,Q=X[:6],X[6:];V=verify(X,True);Z=target(H,Q);W=verify(Z+Q,True);assert V['convexity']==W['convexity'];tot['no_seven_original']+=V['convexity']<=6;tot['stocks']+=1
   tot['actual_pair_H_signs']+=6*len(list(combinations(Q,2)))
   tot['changed_two_H_signs']+=sum(orient(H[i],H[j],q)!=orient(Z[i],Z[j],q)for i,j in combinations(range(6),2)for q in Q)
   for k in range(2,n+1):
    for B in combinations(Q,k):
     for e in range(64):
      U=[H[i]for i in range(6)if e>>i&1]+list(B);V1=[Z[i]for i in range(6)if e>>i&1]+list(B);assert (len(hull(U))==len(U))==(len(hull(V1))==len(V1));tot['subsets']+=1
  print('type',m,b,'MATCH',flush=True)
 print(json.dumps(tot,sort_keys=True));print('MATCH outer angular transfer actual whole convex subsets')
