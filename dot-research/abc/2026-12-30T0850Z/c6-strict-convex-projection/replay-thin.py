from fractions import Fraction as F
from itertools import combinations,product
from math import lcm
from collections import Counter
import json,random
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
   P.append((x+lam*b,lam*lam*Z[0],lam**12*Z[1]))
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
def givens(rows,i,j,t):
 c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
 for r in rows:
  a,b=r[i],r[j];r[i]=c*a-s*b;r[j]=s*a+c*b
def frames(d,n):
 basis=lambda:[[F(int(i==j)) for j in range(d)] for i in range(2)]
 yield basis()
 for z in range(5):
  r=basis();R=random.Random(4112+z+100*d)
  for _ in range(5):
   i,j=R.sample(range(d),2);givens(r,i,j,F(R.randrange(-9,10),11))
  yield r
 for t in [1-F(3,n*n),1-F(1,4*n*n),F(1)]:
  r=basis();givens(r,0,2,t)
  if d==4:givens(r,1,3,1-F(2,n*n))
  yield r
def project_controls(H,slopes,d,n):
 for R in frames(d,n):
  assert dot(R[0],R[0])==dot(R[1],R[1])==1 and dot(R[0],R[1])==0
  a,b=R[0][:2];c,d0=R[1][:2];eps=F(1,n*n)
  t1=a*a+c*c-eps*eps;t2=b*b+d0*d0-eps*eps;t3=a*b+c*d0
  if min(t1,t2)<0 or t1*t2<t3*t3:
   C['excluded_near_singular_frames']+=1;continue
  det0=a*d0-b*c
  assert det0
  B=[[ (d0*x-b*y)/det0 for x,y in zip(*R)], [(-c*x+a*y)/det0 for x,y in zip(*R)]]
  assert B[0][:2]==[1,0] and B[1][:2]==[0,1]
  if abs(det0)<F(12,n*n):C['verified_near_threshold_frames']+=1
  for i,ss in enumerate(slopes):
   normal=introw(tuple(y-ss*x for x,y in zip(*B)))
   hi=H[i];vi=dot(normal,hi[1:])
   for j,hj in enumerate(H):
    if i==j:continue
    assert dot(normal,hj[1:])*hi[0]-vi*hj[0]>0
    C['actual_projection_strict_supports']+=1
  C['well_conditioned_rational_frames']+=1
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
   S.append((c*z+s)/(-s*z+c))
  for T in specs:
   f=tuple(j*len(P)+i for i in T)
   if max(f)<n:facets.append(f)
 assert len(V)==n and len(set(p[0] for p in V))==n and max(map(abs,S))<1
 HV=[introw((F(1),)+p) for p in V]
 MARGIN=0;normals=[]
 for i,ss in enumerate(S):
  A,dA=introw_d((ss*V[i][0]-V[i][1],-ss,F(1),F(0)));normals.append((A,dA))
  for j,h in enumerate(HV):
   if i==j:continue
   v=dot(A,h);assert v>0
   MARGIN=max(MARGIN,dA.bit_length()+h[0].bit_length()-v.bit_length()+2)
   C['literal_all_copy_projection_supports']+=1
 m0=F(1,2**MARGIN);tol=m0/(100*n*n)
 for p in V:
  assert abs(p[2])<tol;C['literal_3d_thickness_controls']+=1
 LV=lift(V);powers=[]
 for f in facets:
  powers.append(support(LV,f));C['literal_copied_delaunay_facets']+=1;C['literal_copied_power_comparisons']+=n
 project_controls(HV,S,3,n)
 # Small exact scaling makes *both* transverse components of normalized sphere points tiny.
 a=F(1,2**(MARGIN+20+(n*n).bit_length()));Lscale=a.denominator
 HU=[]
 for h in HV:
  assert dot(h[1:],h[1:])<9*h[0]*h[0]
  D=h[0]*Lscale;X,Y,Z=h[1:];ss=X*X+Y*Y+Z*Z
  u=(D*D+ss,2*D*X,2*D*Y,2*D*Z,ss-D*D)
  assert dot(u[1:],u[1:])==u[0]*u[0];HU.append(u);C['exact_sphere_vertices']+=1
  # W=(U+e4)/(2a). Compare each transverse coordinate to the common exact margin bound.
  assert abs(u[3])*Lscale*tol.denominator<2*u[0]*tol.numerator
  assert (u[0]+u[4])*Lscale*tol.denominator<2*u[0]*tol.numerator
  C['literal_4d_thickness_controls']+=2
 for i,(A,dA) in enumerate(normals):
  hi=HU[i]
  for j,hj in enumerate(HU):
   if i==j:continue
   d1=hj[1]*hi[0]-hi[1]*hj[0];d2=hj[2]*hi[0]-hi[2]*hj[0]
   val=A[1]*d1+A[2]*d2
   # This is the true normalized W support gap > m0/2, checked without a rational gcd.
   assert val*Lscale*m0.denominator>dA*hi[0]*hj[0]*m0.numerator
   C['literal_spherical_planar_margin_controls']+=1
 for f,A0 in zip(facets,powers):
  d0,dx,dy,dz,dr=A0
  N=(d0+Lscale*Lscale*dr,Lscale*dx,Lscale*dy,Lscale*dz,Lscale*Lscale*dr-d0)
  vals=[dot(N,h) for h in HU]
  assert min(vals)==0 and sum(v==0 for v in vals)==4 and all(vals[i]==0 for i in f)
  C['strict_actual_inscribed_facets']+=1;C['literal_inscribed_facet_comparisons']+=n
 project_controls(HU,S,4,n)
 C['copy_instances']+=1
 print('verified',len(P),n,len(facets),flush=True)
 return V,facets
for k,m,ns in [(2,2,[4,11]),(3,2,[24,43])]:
 P,slope,specs,L=build(k,m)
 for n in ns:copies(P,slope,specs,L,n)
 C['macro_banks']+=1
print(json.dumps(C,separators=(',',':')),flush=True)
