#!/usr/bin/env python3
from fractions import Fraction as F
import json
def gap(P,t,k):
 v=[sum(c*t**d for d,c in enumerate(p))for p in P]
 return min(v[k]-z for j,z in enumerate(v)if j!=k) if len(P)>1 else F(1)
def bank(P,S):
 Q=[gap(P,t,k)for t,k in S];assert all(z>0 for z in Q)
 return len(S)*(len(P)-1),min(Q)
def sharp2(n):
 P=[[0,0,0,-1],[0,0,0,1]]
 R=[3*j for j in range(1,n+1)]
 for r in R:P.append([F(1,16)-F(r**3,2),0,F(3*r,2),0])
 S=[]
 if n:
  S.append((F(-R[-1]-1),0))
  for j in range(n-1,-1,-1):
   r=R[j];S.append((F(-r),2+j));S.append((F(-r+1),0))
 else:S.append((F(-1),0))
 S.append((F(1),1))
 for j,r in enumerate(R):S += [(F(r),2+j),(F(r+1),1)]
 a,M=bank(P,S)
 assert sum(k<2 for t,k in S)==2+2*n
 # Common cubic then distinct small donor-leading perturbations.
 for p in P:p[3]+=3
 eps=min(M,F(1))/F(16*(n+1))/max(abs(t)**3 for t,k in S)
 for j in range(n):P[j+2][3]+=eps*(j+1)
 b,Q=bank(P,S)
 assert all(p[3]for p in P)
 return {"family":"two_holes","owners":2,"donors":n,"owner_runs":2+2*n,"comparisons":a+b,"min_gap":str(Q)}
def common(m,n):
 P=[[0,0,0,0]]
 for j in range(1,m+n):P.append([F(1,16)-9*j*j,6*j,-1,0])
 S=[(F(0),0)]
 for j in range(1,m+n):S += [(F(3*j),j),(F(3*j+1),0)]
 a,M=bank(P,S)
 assert sum(k<m for t,k in S)==2*m-1+n
 for p in P:p[3]=1
 eps=min(M,F(1))/F(16*(n+1))/max(1,*[abs(t)**3 for t,k in S])
 for j in range(n):P[m+j][3]+=eps*(j+1)
 b,Q=bank(P,S)
 assert all(p[3]for p in P)
 return {"family":"common_leading","owners":m,"donors":n,"owner_runs":2*m-1+n,"comparisons":a+b,"min_gap":str(Q)}
def quartic(m):
 P=[]
 for i in range(1,m+1):
  a=10*i
  P.append([F(-1,16)+a*a-a**4,-2*a+4*a**3,1-6*a*a,4*a,-1])
 # owner initial strict samples at center and both lobes, showing same owner.
 old=[(F(10*i)+z,i-1)for i in range(1,m+1)for z in [F(-1,2),0,F(1,2)]]
 a,M=bank(P,old)
 P.append([0,0,0,0,0]);S=[]
 for i in range(1,m+1):S += [(F(10*i)-F(1,2),i-1),(F(10*i),m),(F(10*i)+F(1,2),i-1)]
 b,Q=bank(P,S)
 for p in P:p[4]+=2
 c,V=bank(P,S)
 assert all(p[4]!=0 for p in P)
 return {"family":"quartic_contrast","owners":m,"donors":1,"old_owner_runs":m,"owner_runs":2*m,"comparisons":a+b+c,"min_gap":str(V)}
B=[sharp2(n)for n in [0,1,5,15,30]]+[common(m,n)for m,n in [(1,0),(2,5),(5,3),(12,21),(30,40)]]+[quartic(m)for m in [1,4,10,30,60]]
print(json.dumps({"banks":B,"total_owner_runs":sum(x["owner_runs"]for x in B),"total_comparisons":sum(x["comparisons"]for x in B)},indent=2))
