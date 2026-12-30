#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict
from math import gcd,lcm,ceil
import json
P=list(product([0,1,5,23,101,409],repeat=2));N=len(P);M=6
CO=[13,-7,11,17,-23,29,31,37,-41,43];D=10**15
delta=F(1,2**256);tau=F(1,2**1200);d=(1,997)
def U0(p):
 x,y=p;return sum(a*b for a,b in zip(CO,[1,x,y,x*x,x*y,y*y,x**3,x*x*y,x*y*y,y**3]))
un=[U0(p)for p in P];u=[F(v,D)for v in un]
assert max(map(abs,u))<F(1,4)
def line(p,q):
 a=q[1]-p[1];b=p[0]-q[0];c=-a*p[0]-b*p[1]
 g=gcd(gcd(abs(a),abs(b)),abs(c));a//=g;b//=g;c//=g
 return (-a,-b,-c)if a<0 or(a==0 and b<0)else(a,b,c)
lines=defaultdict(set)
for i,j in combinations(range(N),2):lines[line(P[i],P[j])].update((i,j))
rich=[(K,sorted(I))for K,I in lines.items()if len(I)>=3]
assert len(rich)==13 and all(len(I)==6 for K,I in rich)
L=(0,1,0);I=sorted(lines[L],key=lambda i:P[i][0]);S=[P[i][0]for i in I]
assert len(I)==6
# adapted physical coordinates x=s+r, y=997*r.
def adapt(p):
 x,y=map(F,p);r=y/997;return x-r,r
def ver(p):
 s,r=adapt(p);return (s,r,s*s,s*r,r*r)
def A(i,t):
 s,r=adapt(P[i]);r+=delta*t;v=delta*u[i]
 return (s,r+v,s*s,s*(r+v),r*r+2*r*v)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,b):return tuple(x*b for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return sum(map(abs,a))
O={(i,t):A(i,t)for i in range(N)for t in range(1,M+1)}
C=[(f"end_{i}_{t}",A(i,t))for i in range(N)for t in [0,M+1]]
for i,j in combinations(range(N),2):
 p,q=P[i],P[j];e=(q[0]-p[0],q[1]-p[1]);nn=(-e[1],e[0])
 E=adapt(e);NN=adapt(nn)
 ratios=[2*F(abs(a*nn[0]+b*nn[1]),abs(a*e[0]+b*e[1]))for (a,b,c),J in rich if a*e[0]+b*e[1]]
 K=1+max([0]+[ceil(v)for v in ratios])
 z=ver((F(p[0]+q[0],2),F(p[1]+q[1],2)))
 C.append((f"mid_{i}_{j}",z))
 for sg in [-1,1]:
  vec=(0,0,K*E[0]**2+sg*2*E[0]*NN[0],K*E[0]*E[1]+sg*(E[0]*NN[1]+E[1]*NN[0]),K*E[1]**2+sg*2*E[1]*NN[1])
  C.append((f"cov_{i}_{j}_{sg}",add(z,vec)))
def det3(a):
 return a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0])
def relation(T):
 # use planar means s,r of four actual labels in common macro line.
 i,j=sorted(set(i for i,t in T))[:2];vertical=P[i][0]==P[j][0]
 v=[(1,P[i][1 if vertical else 0],t*D+un[i])for i,t in T]
 lam=[(-1)**k*det3([v[l]for l in range(4)if l!=k])for k in range(4)]
 assert any(lam),(T,"rank<3")
 d0=0
 for a in lam:d0=gcd(d0,abs(a))
 lam=[a//d0 for a in lam];assert sum(lam)==0 and all(sum(a*z[k]for a,z in zip(lam,v))==0 for k in range(3))
 w=tuple(sum(a*z[k]for a,z in zip(lam,[A(i,t)for i,t in T]))for k in range(5))
 assert w[:2]==(0,0)
 return w,lam
patterns=set()
for K,J in lines.items():
 if len(J)>=3:
  patterns.update(combinations(sorted(product(J,[0,1])),4))
 else:
  patterns.add(tuple(sorted(product(J,[0,1]))))
W=[];targetset=tuple(sorted((I[j],0)for j in [0,1,3,4]))
target=None;targetlam=None
for T in sorted(patterns):
 w,lam=relation(T)
 if not any(w):continue
 W.append((T,w))
 if T==targetset:target=w;targetlam=lam
assert target is not None and all(targetlam)
W += [(f"axis_{i}",tuple(F(j==i)for j in range(5)))for i in range(5)]
print("geometry",len(O),len(C),len(patterns),len(W),flush=True)
# positive supports of all guard centers; tau bound including all difference vectors.
def square(K,t):
 a,b,c=K;a=F(a);b=F(a+997*b);c=F(c)-delta*t*b
 return (2*a*c,2*b*c,a*a,2*a*b,b*b),c*c
mn=None;Bmax=0
for K,J in rich:
 for t in range(1,M+1):
  h,z=square(K,t);Bmax=max(Bmax,*map(abs,h))
  for label,c in C:
   v=dot(h,c)+z;assert v>0
   mn=v if mn is None else min(mn,v)
NORM=sum(norm(w)for _,w in W)+(len(C)*(len(C)-1))*max(norm(c)for _,c in C)
assert tau*Bmax*NORM<mn
# Build the row triangle's quartic support.
ua,ub,uc,ud=[F(CO[k],D)for k in [0,1,3,6]]
def ep(J):
 R=[S[j]for j in J]
 return sum(a*b for a,b in combinations(R,2))+uc/ud*sum(R)
G1=(0,1,2,3);G2=(0,1,3,4);G3=(1,2,3,4)
assert ep(G1)<ep(G2)<ep(G3)
def poly(J):
 z=[F(1)]
 for j in J:
  t=S[j];v=[F(0)]*(len(z)+1)
  for i,a in enumerate(z):v[i]-=a*t;v[i+1]+=a
  z=v
 return z
R=[a*(ep(G3)-ep(G2))+b*(ep(G2)-ep(G1))for a,b in zip(poly(G1),poly(G3))]
gamma=R[4]/ud;beta=(R[3]-gamma*uc)/ud
A0=R[0]-beta*ua;A1=R[1]-beta*ub-gamma*ua;A2=R[2]-beta*uc-gamma*ub
assert gamma and R[3]==beta*ud+gamma*uc
T0=[I[j]for j in [1,2,3]]
def isparallel(w,v):
 j=next(j for j,x in enumerate(v)if x)
 return all(w[i]*v[j]==w[j]*v[i]for i in range(5))
# exact support optimizer on G without listing its exponentially many vertices.
def solve(t0):
 h0=(F(0),-2*delta*t0,F(0),F(0),F(1));z0=delta**2*t0*t0
 ht=(delta**2*(A1-t0*gamma),delta*beta,delta**2*A2,delta*gamma,F(0))
 zt=delta**2*(A0-t0*beta)
 assert dot(h0,target)==dot(ht,target)==0
 for i in I:
  z=O[i,t0];v=dot(ht,z)+zt
  assert ((v==0)if i in T0 else (v>0))
 Crows=[(dot(h0,z)+z0,dot(ht,z)+zt)for name,z in C];Wrows=[(dot(h0,w),dot(ht,w))for name,w in W]
 assert min(a for a,b in Crows)>0
 lam=max(-b/a for a,b in Crows);lam0=lam
 origthr=max(-(dot(ht,z)+zt)/(dot(h0,z)+z0)for (i,t),z in O.items()if not(t==t0 and i in I))
 assert lam>origthr and lam>0
 def vertex(lam,full=False):
  h=add(ht,mul(h0,lam))
  v=[a*lam+b for a,b in Crows];order=sorted(range(len(C)),key=lambda i:v[i]);qmin=v[order[0]]
  i0=order[0];base=C[i0][1]
  eta0,etat=Crows[i0];zsum=[F(0)]*5
  # sum of chosen directions from center difference generators.
  for i,j in enumerate(order):
   b=len(C)-1-2*i
   a0,at=Crows[j];eta0+=tau*b*a0;etat+=tau*b*at
   if full:
    for k in range(5):zsum[k]+=b*C[j][1][k]
  tied=[]
  for j,(a,b)in enumerate(Wrows):
   z=a*lam+b
   if not z:tied.append(j)
   sg=-1 if z>=0 else 1
   eta0+=tau*sg*a;etat+=tau*sg*b
   if full:
    w=W[j][1]
    for k in range(5):zsum[k]+=sg*w[k]
  assert eta0>0
  if not full:return eta0,etat
  return eta0,etat,order,v,tied,add(base,mul(zsum,tau))
 for step in range(20):
  a,b=vertex(lam);x=-b/a
  assert x>=lam
  if x==lam:break
  lam=x
 else:raise AssertionError("no convergence")
 a,b,order,v,tied,apex=vertex(lam,True);assert a*lam+b==0
 # Independent scalar support check: sorted algebra sums all unordered center differences.
 abs_pair=sum((2*i-len(C)+1)*v[j]for i,j in enumerate(order))
 abs_explicit=sum(abs(aa*lam+bb)for aa,bb in Wrows)
 assert min(v)-tau*(abs_pair+abs_explicit)==0
 assert abs_pair>=0 and abs_explicit>=0
 h=add(ht,mul(h0,lam));z=zt+lam*z0
 assert dot(h,apex)+z==0
 # For each tied group center difference, check generator parallelism.
 badC=0;nonzero_pairs=0
 for i in range(1,len(order)):
  if v[order[i]]==v[order[i-1]]:
   w=sub(C[order[i]][1],C[order[i-1]][1])
   if any(w):
    nonzero_pairs+=1
    if not isparallel(w,target):badC+=1
 badW=[j for j in tied if not isparallel(W[j][1],target)]
 if badC or badW:
  print("exceptional",t0,badC,len(badW),"center_ties",nonzero_pairs,"Wties",len(tied),flush=True);return None
 # Recover both exposed edge endpoints, including the tied center-difference segments.
 # For a finite tie group, sorting ties by a coordinate where target nonzero
 # chooses the extreme signed sum of their pairwise differences.
 J=next(j for j,v in enumerate(target)if v)
 asc=sorted(order,key=lambda i:(v[i],C[i][1][J]))
 desc=sorted(order,key=lambda i:(v[i],-C[i][1][J]))
 def endpoint(order,sgdir):
  base=C[order[0]][1];sumv=[F(0)]*5
  for i,j in enumerate(order):
   b=len(C)-1-2*i
   for k in range(5):sumv[k]+=b*C[j][1][k]
  for j,(name,w) in enumerate(W):
   s=dot(h,w)
   if s:sg=-1 if s>0 else 1
   else:sg=sgdir*(1 if w[J]>0 else -1)
   for k in range(5):sumv[k]+=sg*w[k]
  return add(base,mul(sumv,tau))
 b0=endpoint(asc,-1);b1=endpoint(desc,1)
 # asc gives lower tied center and tied-center zonotope minimum coordinate
 assert dot(h,b0)+z==dot(h,b1)+z==0
 assert b0!=b1 and isparallel(sub(b1,b0),target)
 zeroed=[];margin=None
 for (i,t),p in O.items():
  q=dot(h,p)+z
  if i in T0 and t==t0:assert q==0;zeroed.append(p)
  else:assert q>0; margin=q if margin is None else min(margin,q)
 # Aux vertices outside row via abstract strictness bound, and concrete check.
 assert dot(h0,b0)+z0>0 and dot(h0,b1)+z0>0
 # Actual rank of the five vertices
 def rank(A):
  a=[list(map(F,r))for r in A];i=0
  for j in range(len(a[0])):
   k=next((k for k in range(i,len(a))if a[k][j]),None)
   if k is None:continue
   a[i],a[k]=a[k],a[i];p=a[i][j];a[i]=[r/p for r in a[i]]
   for k in range(i+1,len(a)):
    z=a[k][j]
    if z:a[k]=[x-z*y for x,y in zip(a[k],a[i])]
   i+=1
   if i==len(a):break
  return i
 assert rank([[1,*p]for p in zeroed+[b0,b1]])==5
 assert rank([[1,*p]for p in O.values()])==6
 print(json.dumps({"delta":str(delta),"tau":str(tau),"macro_count":N,"original_count":len(O),"center_count":len(C),"pattern_count":len(patterns),"explicit_generator_count":len(W),"center_difference_pairs":len(C)*(len(C)-1)//2,"independent_scalar_G_support_zero":True,"t0":t0,"owner_triangle":T0,"row_s":S,"donor_pattern":targetset,"target_lambda":targetlam,"R_evaluation_coefficients":[str(a)for a in R],"lambda_ratio_to_orig_threshold":str(lam/origthr)if origthr else "inf","minimizing_center":C[order[0]][0],"iteration_count":step+1,"all_tied_w":len(tied),"tied_generator_patterns":[W[j][0]for j in tied],"nonzero_center_ties":nonzero_pairs,"all_aux_edge_parallel":True,"original_positive_count":len(O)-3,"simplex_rank":5,"h":[str(x)for x in h],"z":str(z),"two_aux_endpoint_coords":[[str(x)for x in p]for p in [b0,b1]],"min_positive_original":str(margin),"designated_support_min":str(mn),"tau_norm_bound":str(tau*Bmax*NORM)},indent=2),flush=True)
 return True
for t0 in range(1,M+1):
 if solve(t0):break
else:raise AssertionError("no regular actual facet found")
