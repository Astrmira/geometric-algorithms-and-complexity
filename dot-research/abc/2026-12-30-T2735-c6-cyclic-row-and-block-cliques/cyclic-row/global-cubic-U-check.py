#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict,Counter
from math import gcd,lcm
import json,math
P=list(product([0,1,5,23,101,409],repeat=2));n=len(P);M=6
CO=[13,-7,11,17,-23,29,31,37,-41,43];D=10**15;PR=2**61-1
def U(p):
 x,y=p
 return sum(a*b for a,b in zip(CO,[1,x,y,x*x,x*y,y*y,x**3,x*x*y,x*y*y,y**3]))
nums=[U(p)for p in P];u=[F(v,D)for v in nums]
assert len(set(u))==n and max(map(abs,u))<F(1,4)
def line(p,q):
 a=q[1]-p[1];b=p[0]-q[0];c=-a*p[0]-b*p[1]
 g=gcd(gcd(abs(a),abs(b)),abs(c));a//=g;b//=g;c//=g
 if a<0 or (a==0 and b<0):a,b,c=-a,-b,-c
 return a,b,c
L=defaultdict(set)
for i,j in combinations(range(n),2):L[line(P[i],P[j])].update((i,j))
Ls=[(K,sorted(I))for K,I in L.items()if len(I)>=3]
assert len(Ls)==13 and all(len(I)==6 for K,I in Ls)
def s_coord(i,K):return P[i][1]if K[1]==0 else P[i][0]
Um=[(v*pow(D,-1,PR))%PR for v in nums]
def weights(S):
 # top interpolation coefficient weights over distinct ordered s.
 return [pow(__import__("math").prod((x-y)%PR for y in S if y!=x),-1,PR)for x in S]
cnt=Counter();sig=0;row_cubic=[]
# All finitely normalized mixed patterns with M suffixes: global translations of t
# preserve the determinant by fixed column additions.
Ts5=[t for t in product(range(M),repeat=5)if min(t)==0 and max(t)>0]
Ts4={}
for t1,t2 in combinations(range(M),2):
 Ts4[t1,t2]=[v for v in product(range(M),repeat=3)if min((t1,)+v)==0]
for K,I0 in Ls:
 I=sorted(I0,key=lambda i:s_coord(i,K));S=[s_coord(i,K)for i in I]
 # 4 interpolation control: restriction of U is actually cubic.
 J=I[:4];SS=S[:4];w=weights(SS);u3=sum(w[j]*Um[J[j]]for j in range(4))%PR
 assert u3
 for X in combinations(range(6),4):
  SS=[S[j]for j in X];w=weights(SS)
  assert sum(w[j]*Um[I[X[j]]]for j in range(4))%PR==u3
 row_cubic.append(u3)
 # Five distinct macros: project two columns into quotient by 1,s,s².
 for X in combinations(range(6),5):
  SS=[S[j]for j in X];V=[Um[I[j]]for j in X];w4=weights(SS);Ssum=sum(SS)
  w3=[w*(s-Ssum)%PR for w,s in zip(w4,SS)]
  assert sum(a*b for a,b in zip(w4,V))%PR==0
  U3=sum(a*b for a,b in zip(w3,V))%PR;assert U3==u3
  T3=[[w3[j]*t%PR for t in range(M)]for j in range(5)]
  T4=[[w4[j]*t%PR for t in range(M)]for j in range(5)]
  B3=[[w3[j]*(t*t+2*t*V[j])%PR for t in range(M)]for j in range(5)]
  B4=[[w4[j]*(t*t+2*t*V[j])%PR for t in range(M)]for j in range(5)]
  for t in Ts5:
   a=(U3+sum(T3[j][t[j]]for j in range(5)))%PR
   b=sum(T4[j][t[j]]for j in range(5))%PR
   c=sum(B3[j][t[j]]for j in range(5))%PR
   d=sum(B4[j][t[j]]for j in range(5))%PR
   z=(a*d-b*c)%PR;assert z,(K,X,t,"five")
   sig=(sig+z)%PR;cnt["five_macros"]+=1
 # Four macros, one repeat pair: subtract its rows, then eliminate last entry.
 for X in combinations(range(6),4):
  SS=[S[j]for j in X];V=[Um[I[j]]for j in X];w=weights(SS)
  T=[[w[j]*(t+V[j])%PR for t in range(M)]for j in range(4)]
  B=[[w[j]*(t*t+2*t*V[j])%PR for t in range(M)]for j in range(4)]
  for r in range(4):
   oth=[j for j in range(4)if j!=r]
   for t1,t2 in combinations(range(M),2):
    H=(t1+t2+2*V[r])%PR
    A0=T[r][t1];B0=B[r][t1]
    for vv in Ts4[t1,t2]:
     z=(B0+sum(B[j][t]for j,t in zip(oth,vv))-H*(A0+sum(T[j][t]for j,t in zip(oth,vv))))%PR
     assert z,(K,X,r,t1,t2,vv,"four")
     sig=(sig+z)%PR;cnt["four_macros_one_repeat"]+=1
 # Three macros, two repeat pairs: integer sums and actual |u|<1/4.
 for i,j in combinations(I,2):
  assert nums[i]!=nums[j] and abs(2*(u[i]-u[j]))<1
  for r in I:
   if r==i or r==j:continue
   for t1,t2 in combinations(range(M),2):
    for v1,v2 in combinations(range(M),2):
     if v1+v2==t1+t2:assert 2*(u[i]-u[j])!=0
     else:assert F(t1+t2-v1-v2)+2*(u[i]-u[j])!=0
     cnt["three_macros_two_repeats_pair_sum"]+=1
print("patterns",dict(cnt),"checksum",sig,flush=True)
# Exact finite delta control for all pair guards and noncollinear triples.
d=(1,997);V=F(2*M)+F(3,2);Q=(M+F(1,4))*V+M*M+F(M,2)
delta=F(1,2**256);pairs=[];Kmax=F(0);mins=None;triple_count=0
for i,j in combinations(range(n),2):
 p=P[i];q=P[j];e=(q[0]-p[0],q[1]-p[1]);nn=(-e[1],e[0]);den=e[0]**2+e[1]**2
 nd=e[0]*d[0]+e[1]*d[1];dd=nn[0]*d[0]+nn[1]*d[1]
 A=F(nd,den);B=F(dd,den);assert B
 ratios=[2*F(abs(a*nn[0]+b*nn[1]),abs(a*e[0]+b*e[1]))for (a,b,c),I in Ls if a*e[0]+b*e[1]]
 C=1+max([0]+[math.ceil(v)for v in ratios])
 H=abs(A)*4*Q+abs(B)*2*C*Q;Kmax=max(Kmax,H)
 pairs.append((i,j,e,nn,C,H))
 assert 2*H*delta<1
 for k,z in enumerate(P):
  if k in (i,j)or line(p,q)==line(p,z):continue
  a=F((z[0]-p[0])*d[1]-(z[1]-p[1])*d[0],e[0]*d[1]-e[1]*d[0])
  b=F(e[0]*(z[1]-p[1])-e[1]*(z[0]-p[0]),e[0]*d[1]-e[1]*d[0]);assert b
  bound=b*b-delta*abs(b)*V-delta**2*((abs(1-a)+abs(a))*Q+abs(a*a-a)*4*Q+2*abs(a*b)*H+Q)
  assert bound>0
  mins=bound if mins is None else min(mins,bound);triple_count+=1
Smax=max(max(abs(s_coord(i,K))for i in I)for K,I in Ls)
# D0 nonzero and has denominator dividing D². D1 bound from its five columns.
D1bound=120*max(1,Smax)**4*(M+F(1,4))**2
assert 2*Kmax*delta*D*D*D1bound<1
# Actual original points and guard centers (homogeneous features in five-space).
def lift(p,t,i):
 x=F(p[0])+delta*t*d[0];y=F(p[1])+delta*t*d[1];a=delta*u[i]
 return (x+a*d[0],y+a*d[1],x*x+2*a*x*d[0],x*y+a*(x*d[1]+y*d[0]),y*y+2*a*y*d[1])
def ver(p):
 x,y=map(F,p);return x,y,x*x,x*y,y*y
orig=[(i,t,lift(p,t,i))for i,p in enumerate(P)for t in range(1,M+1)]
aux=[lift(p,t,i)for i,p in enumerate(P)for t in [0,M+1]]
for i,j,e,nn,C,H in pairs:
 p=P[i];q=P[j];z=ver((F(p[0]+q[0],2),F(p[1]+q[1],2)))
 aux.append(z)
 for sg in [-1,1]:
  K=(C*e[0]**2+sg*2*e[0]*nn[0],C*e[0]*e[1]+sg*(e[0]*nn[1]+e[1]*nn[0]),C*e[1]**2+sg*2*e[1]*nn[1])
  aux.append(z[:2]+tuple(z[2+k]+K[k]for k in range(3)))
def value(z,K,t):
 a,b,c=K;c=F(c)-delta*t*(a*d[0]+b*d[1]);x,y,X,Y,Z=z
 return a*a*X+2*a*b*Y+b*b*Z+2*a*c*x+2*b*c*y+c*c
def determinant(A):
 a=[list(map(F,r))for r in A];sg=1
 for j in range(len(a)):
  k=next((k for k in range(j,len(a))if a[k][j]),None)
  if k is None:return F(0)
  if k!=j:a[j],a[k]=a[k],a[j];sg=-sg
  v=a[j][j];sg*=v
  for k in range(j+1,len(a)):
   b=a[k][j]/v
   for l in range(j+1,len(a)):a[k][l]-=b*a[j][l]
   a[k][j]=0
 return sg
pc=0;zc=0;ac=0;cyc=0;positive=None;vertices=set()
for K,I0 in Ls:
 I=sorted(I0,key=lambda i:s_coord(i,K));si=set(I)
 for t in range(1,M+1):
  Z=[]
  for i,j,z in orig:
   v=value(z,K,t)
   if i in si and j==t:
    assert v==0;zc+=1;Z.append((i,z))
   else:
    assert v>0;pc+=1;positive=v if positive is None else min(positive,v)
  for z in aux:
   v=value(z,K,t);assert v>0
   ac+=1;positive=min(positive,v)
  Z.sort(key=lambda row:s_coord(row[0],K))
  H=[[1,*z]for i,z in Z]
  C0=next(C for C in combinations(range(6),5)if determinant([[r[j]for j in C]for r in H[:5]]))
  sg=None
  for R in combinations(range(6),5):
   v=determinant([[H[i][j]for j in C0]for i in R]);assert v
   sign=1 if v>0 else -1
   if sg is None:sg=sign
   assert sign==sg;cyc+=1
 # every vertex on two nonparallel lines -> singleton intersection of supports.
for i in range(n):
 K=[K for K,I in Ls if i in I];assert len(K)>=2
 assert any(a*d-b*c for (a,b,_),(c,d,_)in combinations(K,2))
print(json.dumps({"macro_labels":n,"rich_lines":len(Ls),"row_sizes":dict(Counter(len(I)for K,I in Ls)),"original_labels":len(orig),"auxiliary_centers":len(aux),"u_coefficients":CO,"u_denominator":D,"delta":str(delta),"d":d,"candidate_patterns":dict(cnt),"checksum_mod_prime":str(sig),"triple_noncollinearity_inequalities":triple_count,"min_triple_gap":str(mins),"Kmax":str(Kmax),"determinant_ratio_bound":str(D1bound),"scaled_cross_bound_times_denominator":str(2*Kmax*delta*D*D*D1bound),"strict_original_row_supports":pc,"row_zero_contacts":zc,"strict_guard_row_supports":ac,"cyclic_row_minors":cyc,"minimum_positive_support":str(positive),"all_originals_true_vertices":len(orig)},indent=2),flush=True)
