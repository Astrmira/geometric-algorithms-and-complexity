#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product,combinations
from collections import defaultdict
from math import gcd,lcm
from random import Random
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det3(A):
 a,b,c=A;return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def norm(v):
 d=lcm(*(z.denominator for z in map(F,v)));v=[int(z*d)for z in v];g=0
 for z in v:g=gcd(g,abs(z))
 if not g:return None
 v=[z//g for z in v];return tuple(-z for z in v)if next(z for z in v if z)<0 else tuple(v)
def rank(A):
 A=[list(map(F,r))for r in A];r=0
 for j in range(len(A[0])):
  i=next((i for i in range(r,len(A))if A[i][j]),None)
  if i is None:continue
  A[r],A[i]=A[i],A[r];z=A[r][j];A[r]=[x/z for x in A[r]]
  for i in range(r+1,len(A)):
   if A[i][j]:
    z=A[i][j];A[i]=[x-z*y for x,y in zip(A[i],A[r])]
  r+=1
  if r==len(A):break
 return r
def solve(A,b):
 A=[list(map(F,r))+[F(y)]for r,y in zip(A,b)]
 for j in range(len(A)):
  i=next((i for i in range(j,len(A))if A[i][j]),None)
  if i is None:raise AssertionError("singular triple")
  A[j],A[i]=A[i],A[j];z=A[j][j];A[j]=[x/z for x in A[j]]
  for i in range(len(A)):
   if i!=j and A[i][j]:
    z=A[i][j];A[i]=[x-z*y for x,y in zip(A[i],A[j])]
 return [r[-1]for r in A]
def main():
 rng=Random(1987204);letters=[F(z)+F(rng.randrange(-100,101),10**9)for z in [0,1,4,13,37,101]];P=list(product(letters,repeat=2));n=len(P);K=1009;D=2**30;M=9;tau=F(1,10**90)
 pr=[(F(K*x+y,K+1),F(y-x,K+1))for x,y in P]
 U=[F(v,2**22)for v in rng.sample(range(-2**18,2**18),n)]
 seed=list(map(F,['1273/32768','123/4096','-887/16384','665/32768','359/32768','-2043/65536']))
 diag=[P.index((s,s))for s in letters]
 for i,z in zip(diag,seed):U[i]=z
 assert len(set(U))==n
 def A(i,t):
  s,r=pr[i];T=D*r+t;u=U[i]
  return (s,T+u,s*s,s*(T+u),T*T+2*T*u)
 O=[A(i,t)for i in range(n)for t in range(1,M+1)];L=[(i,t)for i in range(n)for t in range(1,M+1)]
 C=[A(i,t)for i in range(n)for t in (0,M+1)]
 # Macro line inventory, exact.
 lines=defaultdict(set)
 for i,j in combinations(range(n),2):
  x,y=P[i];X,Y=P[j];g=norm((Y-y,x-X,-(Y-y)*x-(x-X)*y));lines[g].update([i,j])
 assert all(len(v) in (2,6)for v in lines.values())
 rich=[z for z,v in lines.items()if len(v)==6]
 # normals in physical s,r coordinates
 normals=[(a+b,-a+K*b)for a,b,c in rich]
 for i,j in combinations(range(n),2):
  s,r=pr[i];S,R=pr[j];e=(S-s,R-r)
  lam=F(rng.randrange(450000,550000),10**6);x=(1-lam)*s+lam*S;y=D*((1-lam)*r+lam*R)
  Kij=F(rng.randrange(500000,1500000),10**6)
  if i in diag and j in diag:Kij*=abs(e[0])
  AA=1+max([2*Kij*abs(b)/abs(dot((a,b),e))for a,b in normals if dot((a,b),e)]+[1])
  # small independently varying positive excess for generic center comparisons
  AA+=F(rng.randrange(1,1001),1000)
  base=(x,y,x*x,x*y,y*y);C.append(base)
  for sig in [-1,1]:
   ss=AA*e[0]**2;sr=D*(AA*e[0]*e[1]+sig*Kij*e[0]);rr=D*D*(AA*e[1]**2+2*sig*Kij*e[1])
   C.append((x,y,x*x+ss,x*y+sr,y*y+rr))
 C=sorted(set(C));G={tuple(int(i==j)for i in range(5))for j in range(5)}
 chosen=None
 for ids0 in lines.values():
  for ids in combinations([(i,r)for i in sorted(ids0)for r in (0,1)],4):
   R=[A(*z)for z in ids];B=[[1,p[0],p[1]]for p in R];lam=[(-1)**j*det3([B[i]for i in range(4)if i!=j])for j in range(4)]
   w=norm([sum(lam[i]*R[i][j]for i in range(4))for j in range(5)])
   if w:G.add(w)
   if ids==tuple((i,0)for i in diag[:4]):chosen=w
 G=sorted(G);assert chosen[:2]==(0,0) and chosen[2] and chosen[3] and not chosen[4]
 T=tuple((diag[i],t)for i,t in [(0,3),(2,4),(5,4)])
 cc=-F(chosen[3],chosen[2]);sm=[pr[i][0]for i,t in T];X=[[1,s,t+U[i]]for s,(i,t)in zip(sm,T)]
 z0=solve(X,[-t*t-2*t*U[i]for i,t in T]);z1=solve(X,[-cc*s*s-s*(t+U[i])for s,(i,t)in zip(sm,T)])
 q0=(z0[1],z0[2],F(0),F(0),F(1));h0=z0[0];q1=(z1[1],z1[2],cc,F(1),F(0));h1=z1[0]
 ov=[(dot(q0,p)+h0,dot(q1,p)+h1)for p in O];cv=[(dot(q0,p)+h0,dot(q1,p)+h1)for p in C];gv=[(dot(q0,p),dot(q1,p))for p in G]
 assert all(a==0 if l in T else a>0 for l,(a,b)in zip(L,ov))
 assert all(a>0 for a,b in cv)
 assert len(set(cv))==len(cv),('identical center score expressions',len(cv)-len(set(cv)))
 assert [g for g,(a,b)in zip(G,gv)if a==b==0]==[chosen]
 # all center pair-difference generators are included RAW; evaluate their
 # support sum exactly using sorted center scores, no quadratic-size materialization.
 N=len(C)
 def scorepairs(x):
  order=sorted(range(N),key=lambda j:cv[j][0]+x*cv[j][1])
  coefs=tuple(sum((2*i-N+1)*cv[j][h]for i,j in enumerate(order))for h in [0,1])
  return order,coefs
 def exact(x):
  order,(aa,bb)=scorepairs(x);vals=[a+b*x for a,b in gv]
  return cv[order[0]][0]+x*cv[order[0]][1]-tau*(aa+bb*x+sum(abs(z)for z in vals))
 ac,ci=min((-a/b,j)for j,(a,b)in enumerate(cv)if b<0)
 assert exact(F(0))>0 and exact(ac)<0
 # Root is immediately below center crossing with tiny tau. Get exact
 # active affine coefficients from the one-sided sorting at ac.
 order=sorted(range(N),key=lambda j:(cv[j][0]+ac*cv[j][1],-cv[j][1]))
 assert order[0]==ci
 aa,bb=tuple(sum((2*i-N+1)*cv[j][h]for i,j in enumerate(order))for h in [0,1])
 signs=[]
 for a,b in gv:
  z=a+b*ac
  signs.append(1 if z>0 else -1 if z<0 else -1 if b>0 else 1 if b<0 else 0)
 aa+=sum(z*p[0]for z,p in zip(signs,gv));bb+=sum(z*p[1]for z,p in zip(signs,gv))
 root=-(cv[ci][0]-tau*aa)/(cv[ci][1]-tau*bb)
 assert exact(root)==0 and root>0 and root<ac
 rv=[a+b*root for a,b in cv];sgv=[a+b*root for a,b in gv]
 assert len(set(rv))==N and [g for g,z in zip(G,sgv)if z==0]==[chosen]
 assert all(a+b*root==0 if l in T else a+b*root>0 for l,(a,b)in zip(L,ov))
 # endpoint of center-diff zonotope support: sum of c_low-c_high.
 order=sorted(range(N),key=lambda i:rv[i]);assert order[0]==ci
 shift=[tau*sum((N-1-2*i)*C[l][j]for i,l in enumerate(order))for j in range(5)]
 for g,z in zip(G,sgv):
  if z:
   sg=-1 if z>0 else 1
   for j in range(5):shift[j]+=tau*sg*g[j]
 ends=[tuple(C[ci][j]+shift[j]+tau*sg*chosen[j]for j in range(5))for sg in (-1,1)]
 q=[a+root*b for a,b in zip(q0,q1)];h=h0+root*h1
 assert all(dot(q,p)+h==0 for p in ends)
 assert rank([[1,*A(*l)]for l in T]+[[1,*p]for p in ends])==5
 # check all designated square signs and exact implicit G support.
 designated=0
 for z in rich:
  aa,bb,cc=z;n1=aa+bb;n2=-aa+K*bb
  for t in range(1,M+1):
   hsh=F(cc)-F(n2*t,D);v=(2*hsh*n1,2*hsh*F(n2,D),n1*n1,F(2*n1*n2,D),F(n2*n2,D*D));h=hsh*hsh
   row=[dot(v,p)+h for p in O];assert min(row)==0 and sum(z==0 for z in row)==6
   rs=sorted(dot(v,p)+h for p in C)
   support=sum((2*i-N+1)*z for i,z in enumerate(rs))+sum(abs(dot(v,g))for g in G)
   assert rs[0]-tau*support>0;designated+=1
 # target strict exposures for selective offending w, sample of off-diagonal labels.
 duplicatechecks=0
 for i in [j for j in range(n)if j not in diag][::5]:
  for t0 in [2,5,8]:
   s,r=pr[i];x=s;y=D*r+t0
   c=F(1,10**7);a=-c*F(chosen[2],chosen[3]);assert c>a*a/4
   v=(-2*c*x-a*y,-a*x-2*y,c,a,1);h=c*x*x+a*x*y+y*y
   assert dot(v,chosen)==0
   rO=[dot(v,p)+h for p in O];assert all(z==0 if l==(i,t0)else z>0 for l,z in zip(L,rO))
   rs=sorted(dot(v,p)+h for p in C)
   support=sum((2*i-N+1)*z for i,z in enumerate(rs))+sum(abs(dot(v,g))for g in G)
   assert rs[0]-tau*support>0;duplicatechecks+=1
 print(json.dumps({"macro_labels":n,"suffix":M,"originals":len(O),"centers":N,"raw_center_difference_segments":N*(N-1)//2,"other_generators":len(G),"designated_supports_verified":designated,"genuine_offending_generator":chosen,"simplex_exact_rank":5,"simplex_original_contacts":[list(z)for z in T],"distinct_center_scores_at_root":len(set(rv)),"sampled_strict_duplicate_normals":duplicatechecks,"exact_root":str(root)},indent=2))
if __name__=="__main__":main()
