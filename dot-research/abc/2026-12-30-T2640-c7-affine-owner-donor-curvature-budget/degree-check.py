#!/usr/bin/env python3
from fractions import Fraction as F
import json
def mul(a,b):
 z=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):z[i+j]+=x*y
 return z
def ev(p,t):return sum(c*t**d for d,c in enumerate(p))
def check(D,m,n):
 s=D//2;f=[[F(-i*i),F(2*i)]+[F(0)]*(D-1)for i in range(1,m+1)]
 p=[r[:]for r in f];T=[];h=F(1,20*(s*n+1))
 for j in range(n):
  r=[F(1)]
  for k in range(s):
   a=1+F(j*s+k+1,4*(s*n+1));u,v=a-h,a+h
   T.append((u,a,v,m+j));r=mul(r,[-u,1]);r=mul(r,[-v,1])
  q=p[0][:]
  for d,x in enumerate(r):q[d]-=x
  p.append(q)
 S=[];t=F(1)
 for u,a,v,i in T:
  assert F(1)<u<a<v<F(5,4)
  assert t<u
  S += [((t+u)/2,0),(a,i)];t=v
 S.append(((t+F(5,4))/2,0))
 S += [(F(i),i-1)for i in range(2,m+1)]
 def gaps(P):
  q=[]
  for t,i in S:
   vals=[ev(x,t)for x in P]
   q += [vals[i]-v for j,v in enumerate(vals)if j!=i]
  assert all(x>0 for x in q)
  return min(q)if q else F(1)
 a=gaps(p)
 # all proper, then distinct leading coefficients of donors.
 for q in p:q[D]-=5
 ep=a/F(8*(n+1))/max(1,*[abs(t)**D for t,i in S])
 for j in range(n):p[m+j][D]+=ep*(j+1)
 assert all(q[D] for q in p)
 assert len(set(q[D]for q in p[m:]))==n
 b=gaps(p)
 return {"degree":D,"owners":m,"donors":n,"owner_runs":m+s*n,"samples":len(S),"comparison_rows_each_bank":len(S)*(m+n-1),"before_min_gap":str(a),"after_min_gap":str(b)}
B=[check(D,m,n)for D,m,n in [(1,4,5),(2,3,8),(3,5,13),(4,3,7),(5,2,10),(6,5,11),(7,3,8),(8,2,9),(9,4,6),(10,7,7)]]
print(json.dumps({"banks":B,"total_owner_runs":sum(x["owner_runs"]for x in B),"total_comparison_rows_two_banks":2*sum(x["comparison_rows_each_bank"]for x in B)},indent=2))
