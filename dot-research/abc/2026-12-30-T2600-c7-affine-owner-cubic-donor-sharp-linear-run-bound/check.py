#!/usr/bin/env python3
from fractions import Fraction as F
import json
def eval(p,t):return sum(c*t**d for d,c in enumerate(p))
def check(m,n):
 p=[[-i*i,2*i,0,0]for i in range(1,m+1)]
 r=F(1,20*(n+1));a=[F(1)+F(j,4*(n+1))for j in range(1,n+1)]
 intervals=[(v-r,v+r)for v in a]
 assert all(F(1)<l<h<F(5,4)for l,h in intervals)
 assert all(intervals[j][1]<intervals[j+1][0]for j in range(n-1))
 for v in a:p.append([p[0][0]+r*r-v*v,p[0][1]+2*v,-1,0])
 # Choose sorted strict samples in every owner and donor run.
 S=[]
 t=F(1)
 for j,(l,h)in enumerate(intervals):
  S.extend([((t+l)/2,0),(a[j],m+j)])
  t=h
 S.append(((t+F(5,4))/2,0))
 S.extend((F(i),i-1)for i in range(2,m+1))
 assert len(S)==m+2*n and all(a[0]<b[0]for a,b in zip(S,S[1:]))
 def gaps(Q):
  gap=[]
  for t,i in S:
   v=[eval(q,t)for q in Q]
   gap+= [v[i]-z for j,z in enumerate(v)if i!=j]
  return gap
 M=gaps(p);assert all(z>0 for z in M)
 if not M:M=[F(1)]
 # Add a common proper cubic; then distinct small leading perturbations for donors.
 for q in p:q[3]=-1
 T=max(1,*[abs(t)**3 for t,_ in S])
 eps=min(M)/F(8*(n+1))/T
 for j in range(n):p[m+j][3]+=eps*(j+1)
 assert all(q[3] for q in p)
 assert len(set(q[3]for q in p[m:]))==n
 P=gaps(p);assert all(z>0 for z in P)
 return {"owners":m,"donors":n,"owner_runs":m+n,"samples":len(S),"strict_comparisons_per_bank":len(S)*(m+n-1),"initial_min_gap":str(min(M)),"perturbed_min_gap":str(min(P)if P else 1)}
B=[check(m,n)for m,n in [(1,0),(1,8),(2,6),(3,1),(4,12),(7,9),(20,31),(50,70)]]
print(json.dumps({"banks":B,"total_owner_runs":sum(b["owner_runs"]for b in B),"total_strict_comparisons_two_banks":2*sum(b["strict_comparisons_per_bank"]for b in B)},indent=2))
