
from fractions import Fraction as Q
from itertools import combinations,product
from math import gcd,lcm,ceil
from functools import lru_cache
from random import Random

def dot(x,y):return sum(a*b for a,b in zip(x,y))
def add(x,y):return tuple(a+b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def mul(a,x):return tuple(a*b for b in x)
def norm2(x):return dot(x,x)
def det(u,v):return u[0]*v[1]-u[1]*v[0]
def primitive(L):
 D=lcm(*(Q(x).denominator for x in L));z=[int(Q(x)*D) for x in L]
 g=gcd(*z);assert g
 z=[x//g for x in z]
 if next(x for x in z if x)!=abs(next(x for x in z if x)):z=[-x for x in z]
 return tuple(z)
def line(p,q):
 assert p!=q
 A=q[1]-p[1];B=p[0]-q[0];C=A*p[0]+B*p[1]
 return primitive((A,B,C))
def residual(L,p):return dot(L[:2],p)-L[2]
def intersect(L,M):
 D=det(L,M)
 if not D:return None
 return Q(L[2]*M[1]-L[1]*M[2],D),Q(L[0]*M[2]-L[2]*M[0],D)
def candidates(P,L):
 C=set(P)
 for i,j in combinations(L,2):
  c=intersect(i,j)
  if c is not None:C.add(c)
 return sorted(C)
def sphere(p):
 r=norm2(p);return 2*p[0]/(1+r),2*p[1]/(1+r),(r-1)/(1+r)
def project(x):
 assert x[2]<1
 return x[0]/(1-x[2]),x[1]/(1-x[2])
def score(x,c,n,a,b):
 z=sub(x,c);N=dot(z,n)**2/norm2(n)
 return (norm2(z)-N)/(a*a)+N/(b*b)
def maskline(L,p):return sum((residual(li,p)==0)<<i for i,li in enumerate(L))
def maskell(E,x):
 ans=0
 for i,(n,c,a,b) in enumerate(E):
  val=score(x,c,n,a,b)
  if val<=1:ans|=1<<i
 return ans
def weak_tau(m,masks):
 masks=set(masks)-{0}
 masks=tuple(a for a in sorted(masks,key=int.bit_count,reverse=True) if not any(a!=b and a&b==a for b in masks))
 allbits=(1<<m)-1
 S=allbits;upper=0
 while S:
  a=max(masks,key=lambda a:(S&a).bit_count());S&=~a;upper+=1
 nodes=0
 @lru_cache(None)
 def yes(S,k):
  nonlocal nodes;nodes+=1
  if not S:return True
  if not k:return False
  gains=set(S&a for a in masks)-{0}
  sizes=sorted((a.bit_count() for a in gains),reverse=True)
  if sum(sizes[:k])<S.bit_count():return False
  opts=None
  for i in range(m):
   if not (S>>i&1):continue
   a=[a for a in gains if a>>i&1]
   a.sort(key=int.bit_count,reverse=True)
   good=[]
   for a0 in a:
    if not any(a0&b==a0 for b in good):good.append(a0)
   if opts is None or len(good)<len(opts):opts=good
  return any(yes(S&~a,k-1) for a in opts)
 lower=(m+max(a.bit_count() for a in masks)-1)//max(a.bit_count() for a in masks)
 for k in range(lower,upper+1):
  if yes(allbits,k):return k,nodes
 raise AssertionError("greedy upper failed")

def basebank(k,d):
 rng=Random(913+12*d+k);G=list(product(range(1,k+1),repeat=d))
 specs=[]
 for bits in product([False,True],repeat=d):
  if not any(bits):continue
  st=[i for i,b in enumerate(bits) if not b]
  for vals in product(range(1,k+1),repeat=len(st)):
   fixed=dict(zip(st,vals));specs.append([tuple(j if b else fixed[i] for i,b in enumerate(bits)) for j in range(1,k+1)])
 for it in range(1000):
  V=[(rng.randint(-150,150),rng.randint(-150,150)) for _ in range(d)]
  def proj(x):return tuple(sum(x[i]*V[i][j] for i in range(d)) for j in range(2))
  P=[proj(x) for x in G]
  if len(set(P))!=len(P):continue
  L=[line(proj(s[0]),proj(s[-1])) for s in specs]
  if len(set(L))!=len(L):continue
  if not all(sum(residual(li,p)==0 for p in P)==k for li in L):continue
  C=candidates(P,L);ps=set(P)
  if any(maskline(L,c).bit_count()>2 and c not in ps for c in C):continue
  return [tuple(map(Q,p)) for p in P],L,V
 raise Exception("no generic test projection")

def nerve_circuit(L,S,B):
 # Return a nonzero integer inconsistent certificate if selected lines
 # are inconsistent; otherwise return None. Only pairs/triples needed.
 for i,j in combinations(S,2):
  U,V=L[i],L[j]
  if det(U,V)==0:
   assert U!=V
   k=0 if U[0] else 1
   lam=(V[k],-U[k])
   if lam[0]*U[2]+lam[1]*V[2]:
    assert lam[0]*U[0]+lam[1]*V[0]==0 and lam[0]*U[1]+lam[1]*V[1]==0
    return tuple(zip((i,j),lam))
 for i,j,k in combinations(S,3):
  U,V,W=L[i],L[j],L[k]
  lam=(det(V,W),det(W,U),det(U,V))
  if lam[0]*U[2]+lam[1]*V[2]+lam[2]*W[2]:
   assert all(sum(v*L[r][h] for r,v in zip((i,j,k),lam))==0 for h in range(2))
   return tuple(zip((i,j,k),lam))
 return None

rng=Random(118113)
total_labels=total_candidate=total_pairs=total_triples=total_good=total_bad=total_stocks=total_lifts=total_weak=0
gpcontrols=0
for k,d in ((3,2),(3,3),(4,2)):
 P,L,V=basebank(k,d)
 C=candidates(P,L)
 mx=max(abs(v) for p in C for v in p)
 scal=Q(1,128*ceil(mx+1));P=[mul(scal,p) for p in P];L=[primitive((a,b,scal*c)) for a,b,c in L]
 C=candidates(P,L);assert all(norm2(p)<Q(1,64)**2 for p in C)
 B=max(abs(v) for li in L for v in li);D=lcm(*(v.denominator for p in P for v in p))
 a=Q(1,4);b=Q(1,100*B**3*D)
 assert 2*B*b<Q(1,6*B**2) and 2*B*b<Q(1,D)
 E=[];centers=[]
 for li in L:
  j=next(j for j,p in enumerate(P) if residual(li,p)==0);C0=sphere(P[j]);centers.append(j)
  assert norm2(C0)==1 and dot(li,C0)==li[2]
  E.append((li,C0,a,b))
 S=[sphere(p) for p in P]
 for j,x in enumerate(S):
  assert norm2(x)==1 and project(x)==P[j]
  for li,(n,c,aa,bb) in zip(L,E):
   v=score(x,c,n,aa,bb)
   assert (v<1 if residual(li,P[j])==0 else v>1)
   total_labels+=1
 masks=[]
 for p in C:
  M=maskline(L,p);x=sphere(p);assert norm2(x)==1 and project(x)==p
  assert maskell(E,x)==M
  assert all(score(x,*E[i][1:2],E[i][0],a,b)<1 for i in range(len(E)) if M>>i&1)
  masks.append(M);total_lifts+=1
 total_candidate+=len(C)
 # Every inconsistent subcollection reduced to a certified pair/triple.
 # Every consistent pair/triple has a lifted strict witness.
 for sz in (2,3):
  for subf in combinations(range(len(L)),sz):
   pat=sum(1<<i for i in subf)
   cert=nerve_circuit(L,subf,B)
   witnessed=any(M&pat==pat for M in masks)
   assert witnessed==(cert is None)
   if cert:
    assert abs(sum(t*L[i][2] for i,t in cert))>=1
    assert sum(abs(t) for i,t in cert)<=6*B**2
    assert 2*B*b*sum(abs(t) for i,t in cert)<1
    total_bad+=1
   else:total_good+=1
   if sz==2:total_pairs+=1
   else:total_triples+=1
 print("checked all actual stock, lift and nerve witnesses for",k,d,"starting weak-count control",flush=True)
 tau,states=weak_tau(len(L),masks)
 # Real non-stock weak points, including normal perturbations of
 # inside-sphere and outside-sphere candidate lift points.
 for p in C[::max(1,len(C)//30)]:
  x=sphere(p);M=maskline(L,p)
  if not M:continue
  i=next(j for j in range(len(L)) if M>>j&1)
  for s0 in (Q(-1),Q(0),Q(1)):
   w=add(x,mul(s0*b/(8*B),L[i]))
   A=maskell(E,w);J=[j for j in range(len(L)) if A>>j&1]
   if J:
    assert norm2(sub(w,(Q(0),Q(0),Q(-1))))<Q(1,2)**2
    pr=project(w)
    assert all(abs(residual(L[j],pr))<=2*B*b for j in J)
    assert nerve_circuit(L,J,B) is None
    assert any(M0&A==A for M0 in masks)
   total_weak+=1
 # Actual rational general-position perturbation of a small stock, with
 # ellipsoid centers translated together with their original label.
 if (k,d)==(3,2):
  S2=[];step=b/100000
  def det3(A,B,C):
   return A[0]*(B[1]*C[2]-B[2]*C[1])-A[1]*(B[0]*C[2]-B[2]*C[0])+A[2]*(B[0]*C[1]-B[1]*C[0])
  for p,x in zip(P,S):
   for trial in range(1000):
    u=add(p,(step*rng.randint(-50,50),step*rng.randint(-50,50)));z=sphere(u)
    if z in S2:continue
    if any(det3(sub(t,z),sub(v,z),sub(w,z))==0 for t,v,w in combinations(S2,3)):continue
    assert norm2(sub(z,x))<(b/100)**2
    S2.append(z);break
   else:raise AssertionError("no perturbation")
  E2=[(li,S2[centers[i]],a,b) for i,li in enumerate(L)]
  for j,x in enumerate(S2):
   assert norm2(x)==1
   assert maskell(E2,x)==maskline(L,P[j]);gpcontrols+=len(L)
  # Every previously concurrent subfamily retains a strict common
  # lifted candidate; inconsistent subfamilies remain excluded by
  # the same circuit, with residual allowance 2B(1+.01)b.
  for p,M in zip(C,masks):
   x=sphere(p)
   for i in range(len(L)):
    if M>>i&1:assert score(x,E2[i][1],E2[i][0],a,b)<1
  assert all(abs(det3(sub(x,y),sub(z,y),sub(w,y)))>0 for x,y,z,w in combinations(S2,4))
  assert 2*B*Q(101,100)*b*6*B**2<1
  print("general-position rational sphere stock",len(S2),"coplanar quadruple exclusions",len(list(combinations(S2,4))),"trace checks",gpcontrols)
 print("actual transferred line bank",k,d,"stock",len(P),"lines",len(L),"candidate positions",len(C),"exact weak piercing",tau,"memo states",states)
 total_stocks+=1
print("actual line banks",total_stocks,"strict stock incidence/exclusions",total_labels,"actual lifted masks",total_lifts)
print("exact pair/triple nerve controls",total_pairs,total_triples,"consistent strict witnesses",total_good,"inconsistent integer circuits",total_bad,"actual perturbed weak-point masks",total_weak)

# Independent m=3 affine-flat transfer in R^4, for two different flat
# dimensions and full nerves (not merely planar line controls).
import sympy as sy
from math import factorial
def Sf(p):
 r=norm2(p);return tuple(2*v/(1+r) for v in p)+((r-1)/(1+r),)
def projection(p):return tuple(v/(1-p[-1]) for v in p[:-1])
def sm(z):return sy.Rational(z.numerator,z.denominator) if isinstance(z,Q) else sy.Rational(z)
def fr(z):return Q(int(z.p),int(z.q))
def solve_flat(rows,m):
 if not rows:return (Q(0),)*m
 M=sy.Matrix([[sm(x) for x in row] for row in rows]);R,piv=M.rref()
 if m in piv:return None
 x=[Q(0)]*m
 for j,i in enumerate(piv):x[i]=fr(R[j,m])
 assert all(dot(row[:-1],x)==row[-1] for row in rows)
 return tuple(x)
def proof_circuit(rows,m,B):
 assert solve_flat(rows,m) is None
 for s in range(1,m+2):
  for ii in combinations(range(len(rows)),s):
   z=[rows[i] for i in ii]
   if solve_flat(z,m) is not None:continue
   A=sy.Matrix([row[:-1] for row in z])
   for v in A.T.nullspace():
    c=[fr(w) for w in v]
    if dot(c,[row[-1] for row in z])==0:continue
    C=primitive(c)
    assert all(sum(t*row[j] for t,row in zip(C,z))==0 for j in range(m))
    assert abs(dot(C,[row[-1] for row in z]))>=1
    assert sum(map(abs,C))<=(m+1)*factorial(m)*B**m
    return C
 raise AssertionError("missing circuit")
def flatmask(F,p):
 return sum(all(dot(row[:-1],p)==row[-1] for row in f)<<j for j,f in enumerate(F))
def flat_ellscore(E,x):
 n,G,c,a,b=E;z=sub(x,c);s=[dot(row,z) for row in n]
 norm=sum(s[i]*G[i][j]*s[j] for i in range(len(s)) for j in range(len(s)))
 return (norm2(z)-norm)/a**2+norm/b**2
flatbanks=flatlabels=flatgood=flatbad=flatwitness=0
m=3
P0=list(product((Q(0),Q(1),Q(2)),repeat=m))
Fs0=[
 [
  [(1,0,0,0)],[(0,1,0,0)],[(0,0,1,0)],
  [(1,1,1,1)],[(1,0,0,1)],[(1,1,0,0)],[(1,0,1,2)]
 ],
 [
  [(0,1,0,0),(0,0,1,0)],[(1,0,0,0),(0,0,1,0)],
  [(1,0,0,1),(0,0,1,1)],[(1,-1,0,0),(0,1,-1,0)],
  [(1,-1,0,0),(0,0,1,1)],[(0,1,-1,0),(1,0,0,2)],
  [(1,0,0,1),(0,1,0,1)]
 ]
]
for F0 in Fs0:
 M=len(F0);reps=[]
 for S0 in range(1,1<<M):
  z=solve_flat([r for i,f in enumerate(F0) if S0>>i&1 for r in f],m)
  if z is not None:reps.append(z)
 mx=max(abs(x) for p in P0+reps for x in p);scal=Q(1,256*ceil(mx+1))
 F=[[primitive(tuple(r[:-1])+(scal*r[-1],)) for r in f] for f in F0]
 P=[mul(scal,p) for p in P0]
 B=max(abs(x) for f in F for row in f for x in row);D=lcm(*(x.denominator for p in P for x in p))
 a=Q(1,4);b=Q(1,100*factorial(m+1)*(m+1)*B**(m+1)*D)
 assert all(norm2(p)<Q(1,64)**2 for p in P+[mul(scal,p) for p in reps])
 E=[]
 for i,f in enumerate(F):
  p=next(p for p in P if flatmask(F,p)>>i&1);c=Sf(p)
  N=[tuple(row[:-1])+(row[-1],) for row in f] # A x + c z = c
  assert all(dot(row,c)==r[-1] for row,r in zip(N,f))
  Gram=sy.Matrix([[dot(u,v) for v in N] for u in N]);inv=Gram.inv()
  G=[[fr(inv[j,k]) for k in range(len(N))] for j in range(len(N))]
  E.append((N,G,c,a,b))
 for p in P:
  x=Sf(p);assert norm2(x)==1 and projection(x)==p
  M0=flatmask(F,p)
  for i,e in enumerate(E):
   s=flat_ellscore(e,x)
   assert (s<1 if M0>>i&1 else s>1);flatlabels+=1
 for S0 in range(1,1<<M):
  rows=[r for i,f in enumerate(F) if S0>>i&1 for r in f];z=solve_flat(rows,m)
  if z is None:
   lam=proof_circuit(rows,m,B)
   assert sum(abs(l) for l in lam)*(m+1)*B*b<1
   flatbad+=1
  else:
   assert norm2(z)<Q(1,64)**2
   x=Sf(z)
   for i,e in enumerate(E):
    if S0>>i&1:assert flat_ellscore(e,x)<1;flatwitness+=1
   flatgood+=1
 flatbanks+=1
print("R3 affine-flat to S3 exact general-transfer banks",flatbanks,"strict trace scores",flatlabels,"nonempty subfamilies",flatgood,"inconsistent circuits",flatbad,"strict simultaneous memberships",flatwitness)

# Stronger single-long-axis (actual prolate) transfer. Scaling preserves
# original integer line coefficients, so allowed thin width is O(lambda),
# while sphere curvature only needs O(lambda^2).
def cross3(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def proscore(x,c,e,a,b):
 u=sub(x,c);t=dot(u,e)**2/norm2(e)
 return t/a**2+(norm2(u)-t)/b**2
def promask(E,x):return sum((proscore(x,c,e,a,b)<=1)<<i for i,(n,c,e,a,b) in enumerate(E))
probanks=prostock=prolift=probad=progood=proweak=progp=0
for k,d in ((3,2),(3,3),(4,2)):
 P,L,V=basebank(k,d);C=candidates(P,L)
 M=max(1,ceil(max(sum(map(abs,x)) for x in C)));B=max(abs(v) for li in L for v in li);D=lcm(*(v.denominator for p in P for v in p))
 lam=Q(1,100000*B**3*D*M*M);eta=lam*M;a=Q(1,4);b=64*eta*eta
 assert eta<=Q(1,100000) and 2*B*b/lam<1/Q(D) and 12*B**3*b/lam<1
 E=[];Cs=[]
 for li in L:
  j=next(j for j,p in enumerate(P) if residual(li,p)==0);c=sphere(mul(lam,P[j]));n=(Q(li[0]),Q(li[1]),lam*li[2])
  e=cross3(n,c)
  assert norm2(c)==1 and dot(n,c)==lam*li[2] and dot(e,c)==dot(e,n)==0 and norm2(e)>0
  E.append((n,c,e,a,b));Cs.append(j)
 stock=[sphere(mul(lam,p)) for p in P]
 for p,x in zip(P,stock):
  assert norm2(x)==1 and project(x)==mul(lam,p)
  for li,(n,c,e,a,b) in zip(L,E):
   v=proscore(x,c,e,a,b);assert (v<1 if residual(li,p)==0 else v>1)
   prostock+=1
 masks=[]
 for p in C:
  x=sphere(mul(lam,p));K=maskline(L,p)
  assert promask(E,x)==K
  for i,(n,c,e,a,b) in enumerate(E):
   if K>>i&1:
    u=sub(x,c);z=dot(u,e)**2/norm2(e)
    assert norm2(u)-z<=256*eta**4
    assert proscore(x,c,e,a,b)<1
    prolift+=1
  masks.append(K)
 for sz in (2,3):
  for J in combinations(range(len(L)),sz):
   cert=nerve_circuit(L,J,B)
   K=sum(1<<i for i in J);assert (cert is None)==any(M0&K==K for M0 in masks)
   if cert:
    assert 2*B*b/lam*sum(abs(t) for i,t in cert)<1
    probad+=1
   else:progood+=1
 for p in C[::max(1,len(C)//30)]:
  x=sphere(mul(lam,p));K=maskline(L,p)
  if not K:continue
  i=next(i for i in range(len(L)) if K>>i&1)
  for z in (-1,0,1):
   w=add(x,mul(z*b/(8*B),E[i][0]));K=promask(E,w);J=[j for j in range(len(L)) if K>>j&1]
   if J:
    assert w[-1]<Q(-1,2)
    X=mul(1/lam,project(w))
    assert all(abs(residual(L[j],X))<=2*B*b/lam for j in J)
    assert nerve_circuit(L,J,B) is None
   proweak+=1
 # Keep centers at the perturbed stock even for the prolate shape.
 if (k,d)==(3,2):
  shifted=[]
  step=b/100000
  for p,x in zip(P,stock):
   for trial in range(1000):
    l=add(mul(lam,p),(step*rng.randint(-50,50),step*rng.randint(-50,50)));z=sphere(l)
    if z in shifted or any(det3(sub(t,z),sub(v,z),sub(w,z))==0 for t,v,w in combinations(shifted,3)):continue
    assert norm2(sub(z,x))<(b/100)**2
    shifted.append(z);break
   else:raise AssertionError("no prolate perturbation")
  E2=[(n,shifted[Cs[i]],e,a,b) for i,(n,c,e,a,b) in enumerate(E)]
  for p,x in zip(P,shifted):assert promask(E2,x)==maskline(L,p);progp+=len(L)
  for p in C:
   x=sphere(mul(lam,p));K=maskline(L,p)
   for i,(n,c,e,a,b) in enumerate(E2):
    if K>>i&1:assert proscore(x,c,e,a,b)<1
  assert 12*B**3*b/lam*Q(101,100)<1
 print("same exact trace and nerve prolate bank",k,d,"validated lifted common witnesses",sum(K.bit_count() for K in masks))
 probanks+=1
print("single-long-axis actual banks",probanks,"strict label scores",prostock,"strict lifted memberships",prolift,"inconsistent circuits",probad,"consistent pair/triple controls",progood,"perturbed weak point scores",proweak,"general-position incidences",progp)
# General flat dimension ell tangent space: ell long axes, remaining thin.
tanbanks=tanstock=tangood=tanbad=tanwitness=0
for F0 in Fs0:
 M0=len(F0);reps=[]
 for S0 in range(1,1<<M0):
  z=solve_flat([r for i,f in enumerate(F0) if S0>>i&1 for r in f],m)
  if z is not None:reps.append(z)
 M=max(1,ceil(max(sum(map(abs,p)) for p in P0+reps)))
 B=max(abs(x) for f in F0 for row in f for x in row);D=lcm(*(x.denominator for p in P0 for x in p))
 lam=Q(1,100000*factorial(m+1)*(m+1)*B**(m+1)*D*M*M);eta=lam*M;a=Q(1,4);b=64*eta*eta
 E=[]
 for i,f in enumerate(F0):
  p=next(p for p in P0 if flatmask(F0,p)>>i&1);c=Sf(mul(lam,p))
  N=[tuple(Q(v) for v in row[:-1])+(lam*row[-1],) for row in f]
  assert all(dot(row,c)==lam*r[-1] for row,r in zip(N,f))
  # O: orthogonal projection of origin onto the lifted affine flat.
  G0=sy.Matrix([[dot(u,v) for v in N] for u in N]).inv()
  rhs=sy.Matrix([sm(lam*r[-1]) for r in f]);coeff=[fr(v) for v in G0*rhs]
  O=tuple(sum(t*v[j] for t,v in zip(coeff,N)) for j in range(m+1))
  radial=sub(c,O);assert norm2(O)<=eta**2 and norm2(radial)>=Q(1,4)
  assert all(dot(row,radial)==0 for row in N)
  # Thin coordinates include all existing flat normals AND the
  # in-flat sphere radial direction; tangent long multiplicity is ell.
  N2=N+[radial]
  G2=sy.Matrix([[dot(u,v) for v in N2] for u in N2]).inv()
  G=[[fr(G2[j,k]) for k in range(len(N2))] for j in range(len(N2))]
  E.append((N2,G,c,a,b))
 for p in P0:
  x=Sf(mul(lam,p));K=flatmask(F0,p)
  for i,e in enumerate(E):
   s=flat_ellscore(e,x);assert (s<1 if K>>i&1 else s>1);tanstock+=1
 for S0 in range(1,1<<M0):
  rows=[r for i,f in enumerate(F0) if S0>>i&1 for r in f];z=solve_flat(rows,m)
  if z is None:
   C=proof_circuit(rows,m,B)
   assert sum(map(abs,C))*(m+1)*B*b/lam<1;tanbad+=1
  else:
   x=Sf(mul(lam,z))
   for i,e in enumerate(E):
    if S0>>i&1:assert flat_ellscore(e,x)<1; tanwitness+=1
   tangood+=1
 tanbanks+=1
print("general tangent-flat transfer banks",tanbanks,"strict label scores",tanstock,"nonempty subfamilies",tangood,"inconsistent circuits",tanbad,"strict simultaneous memberships",tanwitness)
print("PASS exact positive-thickness oblate/prolate consensus nerve/trace transfer on sphere")
