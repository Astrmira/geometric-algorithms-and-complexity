from fractions import Fraction as F
from itertools import combinations,product
from math import lcm
from collections import Counter
import json
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(M):
 M=[list(r) for r in M];n=len(M);prev=1;sgn=1
 for k in range(n-1):
  p=next((i for i in range(k,n) if M[i][k]),None)
  if p is None:return 0
  if p!=k:M[p],M[k]=M[k],M[p];sgn=-sgn
  d=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    a=M[i][j]*d-M[i][k]*M[k][j];assert a%prev==0;M[i][j]=a//prev
   M[i][k]=0
  prev=d
 return sgn*M[-1][-1]
def introw_d(v):
 d=lcm(*(x.denominator for x in v));return tuple(int(x*d) for x in v),d
def introw(v):return introw_d(v)[0]
def lift(P):return [introw((F(1),)+p+(dot(p,p),)) for p in P]
def norm(R):
 return tuple((-1)**j*det([r[:j]+r[j+1:] for r in R]) for j in range(len(R[0])))
def support(H,S):
 A=norm([H[i] for i in S])
 assert A[-1]
 if A[-1]<0:A=tuple(-x for x in A)
 s=set(S);vals=[dot(A,h) for h in H]
 assert all((v==0 if i in s else v>0) for i,v in enumerate(vals))
 return A
def build(k,m):
 M=k+m;Q={b:M**(12*(k-b)) for b in range(1,k+1)}
 labels=[(a,h) for h in range(k,1,-1) for a in range(h-1,0,-1)]
 Ts=[F(Q[h]*(h-a)**2,16*k*k) for a,h in labels];H=len(labels)
 assert all(a<b for a,b in zip(Ts,Ts[1:]))
 paths=list(product(range(m),repeat=H))
 leaves=[]
 for path in paths:
  x=F(0);Y=[F(0)]*2;V=[F(0)]*2
  for j,(digit,T) in enumerate(zip(path,Ts)):
   u=1+F(digit,m*M**10);s=F(1,M**(40*j))
   ft=(2*u**3/(3*T),u**4/(6*T*T));dft=(2*u*u/T,2*u**3/(3*T*T))
   x+=s*u;Y=[a+s*u*b+s*s*c for a,b,c in zip(Y,V,ft)];V=[a+s*b for a,b in zip(V,dft)]
  leaves.append((x,Y,V))
 for i,(x,Y,V) in enumerate(leaves):
  for j,(xx,YY,VV) in enumerate(leaves):
   if i==j:continue
   assert xx!=x and YY[0]-Y[0]-(xx-x)*V[0]>0;C['macro_strict_projection_supports']+=1
 B=[(F(16*k*k,Q[b]),F(1,Q[b]**2)) for b in range(1,k+1)]
 diff=[b[0]-a[0] for a,b in zip(B,B[1:])]
 assert all(a<b for a,b in zip(diff,diff[1:]))
 slopes=[diff[0]-1]+[(a+b)/2 for a,b in zip(diff,diff[1:])]+[diff[-1]+1]
 assert len(slopes)==k
 lam=F(1,M**(40*(H+4)))
 P=[];slope=[]
 for x,Y,V in leaves:
  for b,(B1,B2) in enumerate(B,1):
   Z=[Y[0]+lam*b*V[0]+lam*lam*B1,Y[1]+lam*b*V[1]+lam*lam*B2]
   P.append((x+lam*b,lam*lam*Z[0],lam*lam*Z[1]))
   slope.append(lam*lam*(V[0]+lam*slopes[b-1]))
 assert len(set(P))==len(P) and len(set(p[0] for p in P))==len(P)
 for i,p in enumerate(P):
  for j,q in enumerate(P):
   if i==j:continue
   assert q[1]-p[1]-slope[i]*(q[0]-p[0])>0;C['literal_single_bank_projection_supports']+=1
 specs=[]
 for i,j in combinations(range(len(paths)),2):
  z=next(t for t in range(H) if paths[i][t]!=paths[j][t]);a,h=labels[z]
  specs.append((i*k+a-1,i*k+h-1,j*k+a-1,j*k+h-1))
 L=F(1)
 LP=lift(P)
 for S in specs:
  A=support(LP,S);L=max(L,1+sum(abs(F(x,A[-1])) for x in A[:-1]));C['literal_single_bank_delaunay_facets']+=1;C['literal_single_bank_power_comparisons']+=len(P)
 return P,slope,specs,L
def copies(P,slope,specs,L,n):
 J=(n+len(P)-1)//len(P)
 sig=F(1,10**5*n**4)/(1+L+max(sum(abs(x) for x in p) for p in P))
 V=[];S=[];facets=[]
 assert max(map(abs,slope))<F(1,44*n)
 for j in range(J):
  t=F(j,10*n);c=(1-t*t)/(1+t*t);s=2*t/(1+t*t);center=(s,1-c,0)
  for p,z in zip(P,slope):
   if len(V)==n:break
   x,y,zz=p
   V.append((center[0]+sig*(c*x-s*y),center[1]+sig*(s*x+c*y),sig*zz))
   S.append((-c*z-s,-s*z+c,0))
  for T in specs:
   f=tuple(j*len(P)+i for i in T)
   if max(f)<n:facets.append(f)
 assert len(V)==n and len(set(p[0] for p in V))==n
 # Use actual homogeneous integer support tests; no repeated rational gcd operations.
 HV=[introw((F(1),)+p) for p in V]
 MARGIN=0
 normals=[]
 for i,ni in enumerate(S):
  assert ni[1]>0
  ni=tuple(F(x) for x in ni)
  A,dA=introw_d((-dot(ni,V[i]),)+ni);normals.append(A)
  for j,h in enumerate(HV):
   if i==j:continue
   v=dot(A,h);assert v>0
   # v/(dA*h[0]) is the actual gap. This exponent gives a strict lower bound.
   MARGIN=max(MARGIN,dA.bit_length()+h[0].bit_length()-v.bit_length()+2)
   C['literal_all_copy_projection_supports']+=1
 LV=lift(V)
 for f in facets:
  support(LV,f);C['literal_copied_delaunay_facets']+=1;C['literal_copied_power_comparisons']+=n
 # All V have norm < 3. Shrink so perspective normalization changes a support gap
 # by far less than its exact rational lower bound 2^-MARGIN.
 assert all(dot(p,p)<9 for p in V)
 a=F(1,2**(max(0,MARGIN)//2+10))
 HU=[]
 for h in HV:
  # Homogeneous integer stereographic image of a*V.
  D=h[0]*a.denominator;X=h[1]*a.numerator;Y=h[2]*a.numerator;Z=h[3]*a.numerator
  ss=X*X+Y*Y+Z*Z
  u=(D*D+ss,2*D*X,2*D*Y,2*D*Z,ss-D*D)
  assert dot(u[1:],u[1:])==u[0]*u[0];HU.append(u);C['exact_sphere_vertices']+=1
 for i,A in enumerate(normals):
  hi=HU[i]
  for j,hj in enumerate(HU):
   if i==j:continue
   d1=hj[1]*hi[0]-hi[1]*hj[0];d2=hj[2]*hi[0]-hi[2]*hj[0]
   assert A[1]*d1+A[2]*d2>0;C['literal_inscribed_projection_supports']+=1
 for f in facets:
  A=norm([HU[i] for i in f]);vals=[dot(A,h) for h in HU]
  assert any(A) and sum(x==0 for x in vals)==4
  assert min(vals)==0 or max(vals)==0
  assert all(vals[i]==0 for i in f)
  C['strict_actual_inscribed_facets']+=1;C['literal_inscribed_facet_comparisons']+=n
 C['copy_instances']+=1
 print('verified',len(P),n,len(facets),flush=True)
 return V,facets
for k,m,ns in [(2,2,[4,7,15]),(3,2,[24,43,64]),(3,3,[81,100])]:
 P,slope,specs,L=build(k,m)
 for n in ns:copies(P,slope,specs,L,n)
 C['macro_banks']+=1
print(json.dumps(C,separators=(',',':')),flush=True)
