#!/usr/bin/env python3
from pathlib import Path

from itertools import permutations
from fractions import Fraction as F
import json
def add(a,b):return(a[0]+b[0],a[1]+b[1])
def neg(a):return(-a[1],-a[0])
def mul(a,b):
 x=[s*t for s in a for t in b];return(min(x),max(x))
def det(A):
 n=len(A);s=(0,0)
 for p in permutations(range(n)):
  k=sum(p[i]>p[j] for i in range(n) for j in range(i+1,n));r=(1,1)
  for i,j in enumerate(p):r=mul(r,A[i][j])
  s=add(s,neg(r) if k%2 else r)
 return s
def sign(a):return 1 if a[0]>0 else -1 if a[1]<0 else 0
def check(positive,negative,h):
 raw=[list(map(int,l.split())) for l in positive.splitlines()];P=raw[1:22];results=[]
 for l in negative.splitlines():
  i,j,*ent=l.split();pairs=[(int(a),int(b)) for a,b in zip(ent[::3],ent[1::3])]
  M=[]
  for k in range(3):
   M.append([(P[a][k]-P[b][k]-2*h,P[a][k]-P[b][k]+2*h) for a,b in pairs])
  M.append([(1,1)]*4)
  d=det(M);sg=sign(d)
  nums=[];k=(0,0)
  for j,(a,b) in enumerate(pairs):
   T=[r.copy() for r in M]
   for i in range(4):T[i][j]=(int(i==3),int(i==3))
   v=det(T);nums.append(v)
   q=sum(x*x for x in P[a])-sum(x*x for x in P[b])
   e=2*h*sum(abs(x) for x in P[a]+P[b])+6*h*h
   k=add(k,mul(v,(q-e,q+e)))
  results.append((sg and all(sign(v)==sg for v in nums) and sign(k)==sg,[d,nums,k]))
 return results

if __name__=="__main__":
 root=Path(__file__).resolve().parent
 out={}
 for name in ["A","B"]:
  pos=(root/f"cert-{name}.txt").read_text();negative_text=(root/f"negative-{name}.txt").read_text()
  zs=check(pos,negative_text,100000)
  assert all(r[0] for r in zs)
  out[name]=[{"determinant_interval":list(map(str,r[1][0])),"cramer_numerator_intervals":[list(map(str,x)) for x in r[1][1]],"weighted_norm_difference_numerator_interval":list(map(str,r[1][2]))} for r in zs]
 print(json.dumps(out,indent=2,sort_keys=True))
