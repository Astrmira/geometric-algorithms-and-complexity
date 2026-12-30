#!/usr/bin/env python3
from fractions import Fraction as F
from math import lcm
import itertools,json
def det(A):
 A=[list(r) for r in A];n=len(A);p=1;sg=1
 for k in range(n-1):
  if not A[k][k]:
   j=next((j for j in range(k+1,n) if A[j][k]),None)
   if j is None:return 0
   A[k],A[j]=A[j],A[k];sg=-sg
  d=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    z=A[i][j]*d-A[i][k]*A[k][j]
    assert z%p==0;A[i][j]=z//p
  for i in range(k+1,n):A[i][k]=0
  p=d
 return sg*A[-1][-1]
def sg(x):return (x>0)-(x<0)
def build(M,ex,lam_exp):
 k=3;m=2;lev=[(2,3),(1,3),(1,2)];Q=[M**(12*(k-b)) for b in range(1,k+1)]
 B=[(F(144,q),F(1,q*q)) for q in Q];T=[F(Q[h-1]*(h-a)**2,144) for a,h in lev]
 paths=list(itertools.product(range(m),repeat=3));A=[];L=F(1,2**lam_exp)
 for path in paths:
  x=F(0);y=[F(0),F(0)];v=[F(0),F(0)]
  for j,d in enumerate(path):
   u=1+F(d,m*M**10);s=F(1,M**(ex*j));t=T[j]
   f=[2*u**3/(3*t),u**4/(6*t*t)];df=[2*u*u/t,2*u**3/(3*t*t)]
   x+=s*u;y=[z+s*u*w+s*s*e for z,w,e in zip(y,v,f)];v=[w+s*e for w,e in zip(v,df)]
  for b in range(1,k+1):
   X=x+L*b;Z=[z+L*b*w+L*L*e for z,w,e in zip(y,v,B[b-1])]
   A.append([X,*Z,X*X+L**4*sum(t*t for t in Z)])
 # Actual physical P=(X,lambda^2 Z) and ordinary paraboloid lift, with
 # transverse columns rescaled positively; clearing each row denominator.
 den=[lcm(*(a[i].denominator for a in A)) for i in range(4)]
 X=[[int(v*d) for v,d in zip(a,den)] for a in A]
 faces=[];missing=[]
 for i,j in itertools.combinations(range(8),2):
  s=next(a for a,b in enumerate(zip(paths[i],paths[j])) if b[0]!=b[1]);a,h=lev[s]
  faces.append(tuple(sorted((i*k+a-1,i*k+h-1,j*k+a-1,j*k+h-1))))
  if h-a>1:
   for b in range(a+1,h):
    for c in range(2,k):
     missing.append(tuple(sorted((i*k+b-1,j*k+c-1))))
     if b!=c:missing.append(tuple(sorted((j*k+b-1,i*k+c-1))))
 return X,faces,sorted(set(missing)),A,L
def d5(X,S):
 a=X[S[0]]
 return det([[X[s][j]-a[j] for j in range(4)] for s in S[1:]])
def parity(S):return -1 if sum(a>b for j,a in enumerate(S) for b in S[j+1:])%2 else 1
def run(M,e,l):
 X,F0,missing,A,L=build(M,e,l);N=len(X);ch={}
 for S in itertools.combinations(range(N),5):
  d=d5(X,S);assert d;ch[S]=sg(d)
 Fs=[]
 for F4 in itertools.combinations(range(N),4):
  s=0;ok=True
  for j in range(N):
   if j in F4:continue
   W=F4+(j,);z=parity(W)*ch[tuple(sorted(W))]
   if s and z!=s:ok=False;break
   s=z
  if ok:Fs.append(F4)
 E={p for f in Fs for p in itertools.combinations(f,2)}
 assert set(F0)<=set(Fs)
 assert not any(p in E for p in missing)
 # Verify independent convex-hull intersection certificates. An exact
 # affine dependence of six S^3 points has the same sign support as
 # their positive-scaled physical paraboloid columns.
 cert=[]
 for a,b in missing:
  found=False
  for U in itertools.combinations([j for j in range(N) if j not in (a,b)],4):
   S=tuple(sorted((a,b)+U))
   signs=[(-1)**i*ch[S[:i]+S[i+1:]] for i in range(6)]
   z=signs[S.index(a)]
   if any(signs[i]!=(z if j in (a,b) else -z) for i,j in enumerate(S)):continue
   coeff=[(-1)**i*d5(X,S[:i]+S[i+1:]) for i in range(6)]
   assert all(sum(c*X[j][k] for c,j in zip(coeff,S))==0 for k in range(4))
   assert sum(coeff)==0 and all(sg(c)==s for c,s in zip(coeff,signs))
   # Map to actual S^3 via multiply coefficients by positive 1+power norm.
   weights=[F(c)*(1+A[j][3]) for c,j in zip(coeff,S)]
   sphere=[tuple([2*A[j][0]/(1+A[j][3]),2*L*L*A[j][1]/(1+A[j][3]),2*L*L*A[j][2]/(1+A[j][3]),(A[j][3]-1)/(1+A[j][3])]) for j in S]
   assert all(sum(w*t[k] for w,t in zip(weights,sphere))==0 for k in range(4))
   assert sum(weights)==0 and all(sum(t*t for t in p)==1 for p in sphere)
   cert.append(dict(pair=[a,b],support=list(S),signs=signs,genuine_sphere_intersection=True))
   found=True;break
  assert found
 print(json.dumps(dict(M=M,ex=e,lambda_exp=l,N=N,full_rank5_signs=len(ch),actual_facets=len(Fs),actual_edges=len(E),specified_facets=len(F0),predicted_nonedges=len(missing),total_nonedges=N*(N-1)//2-len(E),certificates=cert),sort_keys=True),flush=True)
run(16,40,1024)
