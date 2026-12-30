#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det3(A):
 a,b,c=A;return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def solve(A,b):
 A=[list(map(F,r))+[F(z)]for r,z in zip(A,b)]
 for j in range(len(A)):
  i=next((i for i in range(j,len(A))if A[i][j]),None)
  if i is None:return None
  A[i],A[j]=A[j],A[i];z=A[j][j];A[j]=[x/z for x in A[j]]
  for i in range(len(A)):
   if i!=j and A[i][j]:
    z=A[i][j];A[i]=[x-z*y for x,y in zip(A[i],A[j])]
 return [r[-1]for r in A]
def main():
 s=list(map(F,[0,1,4,13,37,101]));u=list(map(F,['1273/32768','123/4096','-887/16384','665/32768','359/32768','-2043/65536']));M=9;k=6
 def A(i,t):return (s[i],t+u[i],s[i]**2,s[i]*(t+u[i]),t*t+2*t*u[i])
 O=[A(i,t)for i in range(k)for t in range(1,M+1)]
 generators=[]
 for ids in combinations(range(k),4):
  P=[A(i,0)for i in ids];B=[[1,p[0],p[1]]for p in P];lam=[(-1)**j*det3([B[i]for i in range(4)if i!=j])for j in range(4)]
  w=[sum(lam[i]*P[i][j]for i in range(4))for j in range(5)]
  assert w[:2]==[0,0] and w[2] and w[3] and w[4]==0
  generators.append(-w[3]/w[2])
 # affine score Q(a) along each same-row direction and triple.
 families=[]
 for t in range(1,M):
  for T in combinations([(i,r)for i in range(k)for r in (t,t+1)],3):
   if len({z[1]for z in T})!=2:continue
   X=[[1,s[i],r+u[i]]for i,r in T];z0=solve(X,[-r*r-2*r*u[i]for i,r in T]);assert z0 is not None
   for cc in generators:
    z1=solve(X,[-cc*s[i]**2-s[i]*(r+u[i])for i,r in T]);assert z1 is not None
    q0=(z0[1],z0[2],0,0,1);q1=(z1[1],z1[2],cc,1,0)
    families.append((q0,z0[0],q1,z1[0]))
 st=Counter()
 def feasible(fam,centers):
  q0,h0,q1,h1=fam;lo=None;hi=None
  for p in centers:
   x=dot(q0,p)+h0;y=dot(q1,p)+h1;st["exact_interval_inequalities"]+=1
   if y>0:
    z=-x/y;lo=z if lo is None else max(lo,z)
   elif y<0:
    z=-x/y;hi=z if hi is None else min(hi,z)
   elif x<0:return False
   if lo is not None and hi is not None and lo>hi:return False
  return True
 # first filter exact original/endpoint constraints (independent of D)
 E=[A(i,t)for i in range(k)for t in (0,M+1)]
 pool=[fam for fam in families if feasible(fam,O+E)]
 st["mixed_triple_direction_cases"]=len(families);st["original_endpoint_feasible"]=len(pool)
 out=[]
 for exp in [12,18,24]:
  D=2**exp;R=D*D;C=F(2);mid=[]
  for i,j in combinations(range(k),2):
   x=(s[i]+s[j])/2;v=s[j]-s[i]
   mid.extend([(x,0,x*x,0,0),(x,0,x*x+2*v*v,v*v*D,0),(x,0,x*x+2*v*v,-v*v*D,0)])
  deriv=[(R,0,R*C,0,0),(-R,0,R*C,0,0)]
  base=[fam for fam in pool if feasible(fam,O+E+mid)]
  new=[fam for fam in base if feasible(fam,O+E+mid+deriv)]
  for t in range(1,M+1):
   q=(0,-2*t,0,0,1);assert all(dot(q,p)+t*t>0 for p in deriv)
   st["strict_designated_guard_signs"]+=2
  out.append({"delta_power":exp,"R":R,"before_derivative_guards":len(base),"after_derivative_guards":len(new)})
  if not new:break
 assert out[-1]["after_derivative_guards"]==0
 print(json.dumps({**st,"banks":out},indent=2))
if __name__=="__main__":main()
