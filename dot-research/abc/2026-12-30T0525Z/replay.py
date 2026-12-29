from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random,json,math
import numpy as np
R=random.Random(1426292026);C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det3(a):
 return a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0])
def normal(rows):
 return tuple((-1)**j*det3([r[:j]+r[j+1:] for r in rows]) for j in range(4))
def orient(n,u):
 h=dot(n,u)
 if h<0:n=tuple(-x for x in n);h=-h
 return n,h
def split(u,w,eps):
 a=tuple(eps*x for x in w);q=dot(a,a);assert dot(u,a)==0
 return [tuple(((1-q)*x+sign*2*y)/(1+q) for x,y in zip(u,a)) for sign in (-1,1)]
def cross3(X,Y):return tuple(X[(j+1)%3]*Y[(j+2)%3]-X[(j+2)%3]*Y[(j+1)%3] for j in range(3))
s=F(3,5);r=F(4,5);u=(s,r,F(0),F(0));v=(s,-r,F(0),F(0));eu=(r,-s,F(0),F(0));ev=(r,s,F(0),F(0))
for z in range(400):
 X=[F(R.randrange(-99,100),R.randrange(1,10)) for _ in range(3)]
 Y=[F(R.randrange(-99,100),R.randrange(1,10)) for _ in range(3)]
 p=tuple(eu[i]*X[0]+(X[i-1] if i>=2 else 0) for i in range(4))
 q=tuple(ev[i]*Y[0]+(Y[i-1] if i>=2 else 0) for i in range(4))
 assert dot(u,p)==dot(v,q)==0
 n,h=orient(normal([sub(u,v),p,q]),u)
 U=cross3(X,Y)
 if not h:continue
 y=sub(tuple(a/h for a in n),u);assert dot(y,u)==0
 YY=(dot(y,eu),y[2],y[3])
 assert all(YY[i]*U[j]==YY[j]*U[i] for i,j in combinations(range(3),2))
 assert YY[0]>0
 C['exact_rational_bisector_radial_maps']+=1
def macro_trig(orbits):
 U=[];V=[]
 for c,s in orbits:
  for j in range(4):
   C2=c*c-s*s;S2=2*c*s
   U.append((F(3,5)*c,F(3,5)*s,F(4,5)*C2,F(4,5)*S2))
   V.append((-F(3,5)*s,F(3,5)*c,-F(8,5)*S2,F(8,5)*C2))
   c,s=-s,c
 assert len(set(U))==len(U) and all(sum(x[j] for x in U)==0 for j in range(4))
 return U,V
S=[tuple(F(i==j) for j in range(4)) for i in range(4)]+[tuple(F(-1,2) for _ in range(4))]
X=[tuple(F(sign*(i==j)) for j in range(4)) for i in range(4) for sign in (-1,1)]
T,Tdir=macro_trig([(F(1),F(0)),(F(3,5),F(4,5)),(F(5,13),F(12,13))])
T2,Tdir2=macro_trig([(F(1),F(0)),(F(3,5),F(4,5)),(F(5,13),F(12,13)),(F(8,17),F(15,17))])
def potential(U,V):
 edges=set()
 for i,j in combinations(range(len(U)),2):
  n,h=orient(normal([sub(U[i],U[j]),V[i],V[j]]),U[i])
  if U[j]==tuple(-a for a in U[i]):
   assert h==0;C['antipodal_nonedges']+=1;continue
  if not h:return None  # exact exceptional finite rational sample; resample
  assert dot(n,U[j])==h
  margins=[dot(n,w)-h for k,w in enumerate(U) if k not in (i,j)]
  if max(margins)==0:return None
  hit=max(margins)<0
  if hit:edges.add((i,j))
  # Independent gnomonic radial first-face test at both endpoints.
  for a,b in ((i,j),(j,i)):
   y=sub(tuple(z/h for z in n),U[a]);assert dot(y,U[a])==0
   ratios={c:(1-dot(U[a],w))/dot(y,w) for c,w in enumerate(U) if c!=a and dot(y,w)>0}
   assert ratios[b]==1
   radhit=all(val>1 for c,val in ratios.items() if c!=b)
   assert hit==radhit
   C['exact_gnomonic_ray_face_tests']+=1
  C['exact_limit_pair_tests']+=1
 return edges
def actual(U,V,eps):
 P=[split(u,w,eps) for u,w in zip(U,V)]
 assert all(dot(x,x)==1 for pp in P for x in pp)
 out=set()
 for i,j in combinations(range(len(U)),2):
  a,b=P[i];c,d=P[j]
  n,h=orient(normal([sub(b,a),sub(c,a),sub(d,a)]),a)
  if not h:continue
  assert all(dot(n,x)==h for x in (a,b,c,d))
  if all(dot(n,x)<h for k,p in enumerate(P) if k not in (i,j) for x in p):out.add((i,j))
  C['literal_refined_fourpoint_tests']+=1
 return out
for U in (S,X,T):
 for rep in range(12):
  for _ in range(100):
   V=[]
   for u in U:
    w=tuple(F(R.randrange(-1000,1001),R.randrange(1,50)) for _ in range(4));v=sub(w,tuple(a*dot(w,u) for a in u));V.append(v)
   if any(not any(v) for v in V):continue
   P=potential(U,V)
   if P is not None:break
  else:raise AssertionError('rational sample retries')
  eps=F(1,2**24)
  for j in range(20):
   A=actual(U,V,eps)
   if A==P:break
   eps/=16
  else:raise AssertionError('nonstabilization')
  C['exact_random_split_banks']+=1;C['exact_random_stabilized_facets']+=len(P)
  C['stabilization_scale_retries']+=j
for U,V in ((T,Tdir),(T2,Tdir2)):
 for t in U:assert dot(t,t)==1
 assert all(dot(u,v)==0 for u,v in zip(U,V))
 D=potential(U,V);assert D is not None and len(D)==len(U)*(len(U)-1)//2
 for eps in (F(1,2**8),F(1,2**16),F(1,2**30)):
  A=actual(U,V,eps)
  if A==D:
   C['dense_deterministic_actual_facets']+=len(A);C['dense_deterministic_banks']+=1;break
 else:raise AssertionError('deterministic dense realization')
print(json.dumps(C,indent=2,sort_keys=True))
# Monte Carlo is separate, not exact proof.
rng=np.random.default_rng(20261229)
for name,Uq in [('simplex5',S),('cross8',X),('trig12',T)]:
 U=np.array(Uq,float);m=len(U);pairs=list(combinations(range(m),2))
 a=np.array([i for i,j in pairs]);b=np.array([j for i,j in pairs]);counts=[];degrees=[]
 for batch in range(20):
  M=500
  V=rng.standard_normal((M,m,4));V-=np.sum(V*U[None,:,:],axis=2)[:,:,None]*U[None,:,:]
  rows=np.stack((np.broadcast_to(U[a]-U[b],(M,len(a),4)),V[:,a],V[:,b]),axis=-2)
  N=np.stack([(-1)**k*np.linalg.det(rows[..., [j for j in range(4) if j!=k]]) for k in range(4)],axis=-1)
  h=np.sum(N*U[a][None,:,:],axis=-1);N*=np.where(h<0,-1.,1.)[:,:,None];h=np.abs(h)
  D=np.einsum('tpf,jf->tpj',N,U)-h[:,:,None]
  for e,(i,j) in enumerate(pairs):D[:,e,i]=D[:,e,j]=-1
  ok=(D.max(axis=-1)<-1e-10)&(h>1e-10)
  counts.extend(ok.sum(axis=1).tolist())
  deg=np.zeros((M,m),int)
  for e,(i,j) in enumerate(pairs):deg[:,i]+=ok[:,e];deg[:,j]+=ok[:,e]
  degrees.extend(deg.tolist())
 counts=np.array(counts);deg=np.array(degrees)
 print(name,json.dumps({'samples':len(counts),'mean':float(counts.mean()),'stderr':float(counts.std(ddof=1)/math.sqrt(len(counts))),'target':m,'vertex_means':deg.mean(axis=0).tolist()}),flush=True)

