from fractions import Fraction as F
import itertools,json,random,math
# A deliberately modest but fully exact version of the monograph's hierarchical block.
k,m=3,2;M=k+m;H=k*(k-1)//2
levels=sorted(itertools.combinations(range(1,k+1),2),key=lambda a:(-a[1],a[1]-a[0]))
Q={b:M**(12*(k-b)) for b in range(1,k+1)}
T=[F(Q[h]*(h-a)**2,16*k*k)for a,h in levels]
B={b:(F(16*k*k,Q[b]),F(1,Q[b]**2))for b in range(1,k+1)}
def ff(t,u):return (2*u**3/(3*t),u**4/(6*t*t))
def df(t,u):return (2*u*u/t,2*u**3/(3*t*t))
def add(v,w):return tuple(a+b for a,b in zip(v,w))
def sc(r,v):return tuple(r*x for x in v)
leaves=[]
for digits in itertools.product(range(m),repeat=H):
 x=F(0);Y=(F(0),F(0));V=Y
 for j,d in enumerate(digits):
  s=F(1,M**(60*j));u=1+F(d,m*M**5)
  x+=s*u;Y=add(Y,add(sc(s*u,V),sc(s*s,ff(T[j],u))));V=add(V,sc(s,df(T[j],u)))
 leaves.append((digits,x,Y,V))
# Positive macro curvature in both directions, first transverse component suffices.
mac_checks=0
for i,j in itertools.combinations(range(len(leaves)),2):
 _,x,y,v=leaves[i];_,xx,yy,vv=leaves[j];assert x<xx and v[0]<(yy[0]-y[0])/(xx-x)<vv[0];mac_checks+=2
lam=F(1,M**300)
P=[]
for d,x,Y,V in leaves:
 for b in range(1,k+1):
  X=x+lam*b;Z=add(Y,add(sc(lam*b,V),sc(lam*lam,B[b])));P.append((X,lam*lam*Z[0],lam*lam*Z[1]))
# Tiny deterministic generic rational perturbation, then exact certificate checks.
rng=random.Random(98429);eps=F(1,M**2200)
P=[tuple(x+eps*rng.randint(-100,100)for x in p)for p in P]
def solve(A,b):
 n=len(A);A=[list(a)+[z]for a,z in zip(A,b)]
 for j in range(n):
  i=next(i for i in range(j,n)if A[i][j]);A[j],A[i]=A[i],A[j]
  t=A[j][j];A[j]=[v/t for v in A[j]]
  for i in range(n):
   if i!=j:
    t=A[i][j];A[i]=[x-t*y for x,y in zip(A[i],A[j])]
 return tuple(a[-1]for a in A)
def norm2(p):return sum(x*x for x in p)
def power(p,c,w):return norm2(p)-2*sum(x*y for x,y in zip(p,c))+w
facets=[];n=len(P);balls=[];slacks=0
for i,j in itertools.combinations(range(len(leaves)),2):
 a,h=levels[next(t for t,(x,y)in enumerate(zip(leaves[i][0],leaves[j][0]))if x!=y)]
 ids=[i*k+a-1,i*k+h-1,j*k+a-1,j*k+h-1]
 vv=solve([[-2*x for x in P[z]]+[F(1)]for z in ids],[-norm2(P[z])for z in ids]);c,w=vv[:3],vv[3];assert norm2(c)-w>0
 for z,p in enumerate(P):
  v=power(p,c,w)
  assert v==0 if z in ids else v>0;slacks+=1
 balls.append((ids,c,w))
# Polygon strict convex chain and strictly exposing planar slopes.
assert all(P[i][0]<P[i+1][0]for i in range(n-1))
s=[(P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0])for i in range(n-1)]
assert all(s[i]<s[i+1]for i in range(n-2))
ms=[s[0]-1]+[(a+b)/2 for a,b in zip(s,s[1:])]+[s[-1]+1]
hi=[ms[i]*P[i][0]-P[i][1]for i in range(n)]
min2=None;bounds=[F(1)]
for i in range(n):
 for j in range(n):
  if i==j:continue
  gap=hi[i]-(ms[i]*P[j][0]-P[j][1]);assert gap>0;min2=gap if min2 is None else min(min2,gap)
  bounds.append(abs(P[i][2])+4*abs(hi[i])*abs(P[i][2]-P[j][2])/gap+1)
# Put v high above all certified spheres, with a little generic perturbation.
for ids,c,w in balls:bounds.append(sum(abs(x)for x in c)+norm2(c)-w+2) # sqrt(r^2)<=r^2+1
V=math.ceil(max(bounds)+1);v=(eps*rng.randint(-100,100),eps*rng.randint(-100,100),F(V)+eps*rng.randint(-100,100))
edgechecks=0
for i in range(n):
 d=hi[i]-(ms[i]*v[0]-v[1]);beta=d/(v[2]-P[i][2]);H0=hi[i]+beta*P[i][2]
 assert H0==ms[i]*v[0]-v[1]+beta*v[2]
 for j,p in enumerate(P):
  L=H0-(ms[i]*p[0]-p[1]+beta*p[2]);assert L==0 if i==j else L>0;edgechecks+=1
 for u in [v]:assert H0-(ms[i]*u[0]-u[1]+beta*u[2])==0
for ids,c,w in balls:assert power(v,c,w)>0
# Mod-prime determinant certification of all affine and cospherical GP minors, including apex.
MOD=2305843009213693951
def mod(x):return x.numerator%MOD*pow(x.denominator%MOD,-1,MOD)%MOD
def detmod(A):
 A=[r[:]for r in A];n=len(A);d=1
 for j in range(n):
  i=next((i for i in range(j,n)if A[i][j]),None)
  if i is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];d=-d
  t=A[j][j];d=d*t%MOD;inv=pow(t,-1,MOD)
  for i in range(j+1,n):
   a=A[i][j]*inv%MOD
   for l in range(j+1,n):A[i][l]=(A[i][l]-a*A[j][l])%MOD
 return d%MOD
Q0=P+[v];L=[[mod(x)for x in p]+[1]for p in Q0];L2=[[mod(x)for x in p]+[mod(norm2(p)),1]for p in Q0]
d4=d5=0
for a in itertools.combinations(range(n+1),4):assert detmod([L[i]for i in a]);d4+=1
for a in itertools.combinations(range(n+1),5):assert detmod([L2[i]for i in a]);d5+=1
# Verify actual 4D sphere-interpreted supports at all points and north pole.
def phi(p):
 z=norm2(p);return tuple(2*x/(1+z)for x in p)+((z-1)/(1+z),)
S=[phi(p)for p in Q0]+[(F(0),F(0),F(0),F(1))];assert all(norm2(p)==1 for p in S)
spherechecks=0;linkchecks=0
for ids,c,w in balls:
 for j,p in enumerate(S):
  f=(1+w)/2+(1-w)*p[3]/2-sum(x*y for x,y in zip(c,p[:3]));assert f==0 if j in ids else f>0;spherechecks+=1
for i in range(n):
 beta=(hi[i]-(ms[i]*v[0]-v[1]))/(v[2]-P[i][2]);H0=hi[i]+beta*P[i][2]
 for j,p in enumerate(S):
  f=H0*(1-p[3])/2-(ms[i]*p[0]-p[1]+beta*p[2])/2;assert f==0 if j in (i,n,n+1) else f>0;linkchecks+=1
print(json.dumps(dict(k=k,m=m,leaves=len(leaves),old_sites=n,polytope_sites=len(S),macro_curvature_checks=mac_checks,projected_turns=n-2,designated_tetrahedra=len(balls),sphere_power_checks=slacks,apex_support_checks=edgechecks,exact_sphere_support_checks=spherechecks,exact_edge_link_checks=linkchecks,gp_four_minors=d4,gp_five_minors=d5,apex_z_bits=V.bit_length(),link_vertices=n,mod_prime=MOD),separators=(',',':')))
