#!/usr/bin/env python3
from fractions import Fraction as F
import itertools,json,random
rng=random.Random(1729)
def val(q,t):return sum(x*t**j for j,x in enumerate(q))
def solve(A,b):
 A=[list(map(F,r))+[F(z)] for r,z in zip(A,b)];n=len(A)
 for j in range(n):
  k=next(i for i in range(j,n) if A[i][j]);A[j],A[k]=A[k],A[j]
  q=A[j][j];A[j]=[z/q for z in A[j]]
  for i in range(n):
   if i==j:continue
   q=A[i][j];A[i]=[x-q*y for x,y in zip(A[i],A[j])]
 return [r[-1] for r in A]
def dot(p,q):return sum(a*b for a,b in zip(p,q))
def lower(S,H,t):
 V=[val(q,t) for q in H];E=[];R=[]
 for i,j in itertools.combinations(range(len(S)),2):
  m=(V[j]-V[i])/(S[j]-S[i]);c=V[i]-m*S[i]
  if all(V[k]-m*S[k]-c>0 for k in range(len(S)) if k not in (i,j)):E.append((i,j))
 # Strict lower hull vertices: use incident lower edges with distinct slopes,
 # taking a slope between their slopes (and one beyond an end if necessary).
 for b in range(len(S)):
  lo=[(V[b]-V[i])/(S[b]-S[i]) for i in range(b)]
  hi=[(V[j]-V[b])/(S[j]-S[b]) for j in range(b+1,len(S))]
  l=max(lo) if lo else None;h=min(hi) if hi else None
  if l is not None and h is not None and l>=h:continue
  m=(l+h)/2 if l is not None and h is not None else l+1 if l is not None else h-1
  assert all(V[j]-m*S[j]>V[b]-m*S[b] for j in range(len(S)) if j!=b)
  R.append((b,m))
 return E,R
def macro(x):
 return [2*x**3/3,x**4/6],[2*x*x,2*x**3/3]
def run(name,x,S,H,lam_exp,do_edges=True):
 L=F(1,2**lam_exp);M=len(x);k=len(S[0]);assert all(a>0 for a in x) and len(set(x))==M
 B=[];Y=[];V=[];P=[];Z=[];D=[]
 for i,a in enumerate(x):
  q1,q2=macro(a);Y.append(q1);V.append(q2)
  B.append([])
  for s,(gamma,beta,alpha) in zip(S[i],H[i]):
   assert alpha==s*s
   w1=(4*a*s*s-beta)/3;w2=(gamma-a*a*s*s+3*a*w1)/6
   B[i].append((w1,w2));X=a+L*s;W=[q1[j]+L*s*q2[j]+L*L*B[i][-1][j] for j in range(2)]
   Z.append((X,*W));P.append((X,L*L*W[0],L*L*W[1]))
 N=len(P);norm=[dot(p,p) for p in P];F4=[];E2=[];mix=0;nonadj=0;macrochecks=0;identity=0
 for i,j in itertools.combinations(range(M),2):
  a,b=x[i],x[j];D0=a*a+4*a*b+b*b;w=(3*(a+b)/D0,6/D0)
  ell=2*a-w[0]*V[i][0]+w[1]*V[i][1];const=a*a-w[0]*Y[i][0]+w[1]*Y[i][1]-ell*a
  for l,t in enumerate(x):
   R=t*t-w[0]*Y[l][0]+w[1]*Y[l][1]-ell*t-const
   assert R==(t-a)**2*(t-b)**2/D0;macrochecks+=1
  for u,v in [(i,j),(j,i)]:
   for q,s in enumerate(S[u]):
    assert D0*(s*s-w[0]*B[u][q][0]+w[1]*B[u][q][1])==val(H[u][q],x[v]);identity+=1
  A,R=lower(S[i],H[i],b);C,T=lower(S[j],H[j],a)
  for e,f in itertools.product(A,C):
   G=(i*k+e[0],i*k+e[1],j*k+f[0],j*k+f[1]);F4.append(G)
   mix+=e!=f;nonadj+=(e[1]-e[0]>1 or f[1]-f[0]>1)
  if do_edges:
   for (u,r),(v,t) in itertools.product(R,T):E2.append((i*k+u,j*k+v,r/D0,t/D0,i,j))
 fc=0
 for G in F4:
  Q=[list(P[id])+[F(1)] for id in G];w=solve(Q,[norm[id] for id in G])
  for i in range(N):
   v=norm[i]-dot(w[:3],P[i])-w[3]
   assert v==0 if i in G else v>0;fc+=1
 ec=0
 for a,b,m,n,i,j in E2:
  # unknowns p,q,ell,c in scaled contact equations
  U=[]
  for id in [a,b]:
   X,W1,W2=Z[id];U.append([W1,-W2,X,1])
  U.extend([[V[i][0],-V[i][1],1,0],[V[j][0],-V[j][1],1,0]])
  w=solve(U,[norm[a],norm[b],2*x[i]+L*m,2*x[j]+L*n])
  for id in range(N):
   X,W1,W2=Z[id];v=norm[id]-dot(w,[W1,-W2,X,1]);assert v==0 if id in (a,b) else v>0;ec+=1
 # Exact sphere point norm checks and positive contact supports after lift.
 for p,z in zip(P,norm):
  sphere=[2*v/(1+z) for v in p]+[(z-1)/(z+1)];assert dot(sphere,sphere)==1
 print(json.dumps(dict(name=name,macros=M,k=k,N=N,lambda_exp=lam_exp,macro_identity_checks=macrochecks,local_identity_checks=identity,tetrahedra=len(F4),different_local_pairs=mix,nonadjacent_local_pairs=nonadj,strict_tet_power_checks=fc,actual_edge_supports=len(E2),strict_edge_power_checks=ec),sort_keys=True),flush=True)
for k in [3,4]:
 S=[F(i) for i in range(1,k+1)];Q=[16**(12*(k-i)) for i in range(1,k+1)]
 h=[[F(1,q*q),-F(16*k*k,q),s*s] for s,q in zip(S,Q)]
 # Each macro coordinate represents a different local strict chord color.
 x=[F(16*k*k,Q[j]*(j-i)**2) for i,j in itertools.combinations(range(k),2)]
 run("reciprocal-color",x,[S[:] for _ in x],[h[:] for _ in x],1024)
# General leaf-specific independent leading chains.
for k,M in [(4,5),(5,7),(6,7)]:
 x=[F(j+1,3) for j in range(M)];S=[];H=[]
 for i in range(M):
  p=sorted(F(rng.randint(1,1000),17) for j in range(k))
  assert len(set(p))==k;S.append(p)
  H.append([[F(rng.randint(-100,100),3),F(rng.randint(-100,100),7),b*b] for b in p])
 run("free-leaf-specific",x,S,H,128)
