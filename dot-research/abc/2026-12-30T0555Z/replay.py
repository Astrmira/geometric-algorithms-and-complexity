from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
import random,json,math
import numpy as np
R=random.Random(1432292026); C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sm(a,b,x=1,y=1):return tuple(x*p+y*q for p,q in zip(a,b))
def det3(a):
 return a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0])
def normal(rows):return tuple((-1)**j*det3([r[:j]+r[j+1:] for r in rows]) for j in range(4))
def rank(rows):
 A=[list(map(F,r)) for r in rows];i=0
 for j in range(4):
  p=next((k for k in range(i,len(A)) if A[k][j]),None)
  if p is None:continue
  A[i],A[p]=A[p],A[i]
  for k in range(i+1,len(A)):
   z=A[k][j]/A[i][j]
   for c in range(j,4):A[k][c]-=z*A[i][c]
  i+=1
  if i==len(A):break
 return i
def faces(P):
 out={}
 for S in combinations(range(len(P)),4):
  n=normal([sub(P[i],P[S[0]]) for i in S[1:]])
  if not any(n):continue
  h=dot(n,P[S[0]]);d=[dot(n,p)-h for p in P]
  C['literal_support_tests']+=1
  if max(d)>0 and min(d)<0:continue
  if max(d)>0:n=tuple(-x for x in n);h=-h
  G=tuple(i for i,v in enumerate(d) if v==0)
  assert all(dot(n,p)<=h for p in P)
  out[G]=n
 return out
def split(u,v,ep):
 w=tuple(ep*x for x in v);r=dot(w,w);assert dot(u,w)==0
 return [tuple(((1-r)*x+2*s*y)/(1+r) for x,y in zip(u,w)) for s in (-1,1)]
def rngV(U,FS):
 oldfaces=set()
 for F0 in FS:
  for l in range(2,5):oldfaces.update(combinations(F0,l))
 for _ in range(100):
  V=[]
  for u in U:
   w=tuple(F(R.randrange(-20,21),R.randrange(1,20)) for _ in range(4))
   v=tuple(x-dot(w,u)*y for x,y in zip(w,u));V.append(v)
  if any(not any(v) for v in V):continue
  ok=True
  for G in oldfaces:
   D=[sub(U[i],U[G[0]]) for i in G[1:]]
   for r in range(1,min(len(G),5-len(G))+1):
    for B in combinations(G,r):
     if rank(D+[V[i] for i in B])!=len(D)+r:ok=False;break
     C['generic_face_rank_controls']+=1
  if ok:return V
 raise AssertionError('generic directions')
def cycle(FS,e):
 Q=[f for f in FS if set(e)<=set(f)]
 adj={f:[g for g in Q if len(set(f)&set(g))==3] for f in Q}
 assert len(Q)>=3 and all(len(z)==2 for z in adj.values())
 S=[Q[0]]
 while len(S)<len(Q):
  j=next(g for g in adj[S[-1]] if len(S)==1 or g!=S[-2])
  assert j not in S;S.append(j)
 assert S[-1] in adj[S[0]]
 return S
def clip(P,v,sgn):
 Q=[]
 for a,b in zip(P,P[1:]+P[:1]):
  aa=sgn*dot(a,v);bb=sgn*dot(b,v)
  if aa>=0:Q.append(a)
  if aa*bb<0:Q.append(sm(a,b,bb/(bb-aa),-aa/(bb-aa)))
 return list(dict.fromkeys(Q))
def clone(i,n,v):return 2*i+(dot(n,v)>0)
def predict(U,V,FS,ES,RS):
 F4=set();F3=set();F2=set();edge=set((2*i,2*i+1) for i in range(len(U)))
 for F0,n in FS.items():
  assert all(dot(n,V[i]) for i in F0)
  F4.add(tuple(sorted(clone(i,n,V[i]) for i in F0)))
 for R,Fpair in RS.items():
  f,g=Fpair;n,m=FS[f],FS[g]
  for u in R:
   a,b=dot(n,V[u]),dot(m,V[u])
   if a*b<0:
    z=sm(n,m,abs(b),abs(a));assert dot(z,V[u])==0
    assert all(dot(z,V[v]) for v in R if v!=u)
    F3.add(tuple(sorted([2*u,2*u+1]+[clone(v,z,V[v]) for v in R if v!=u])))
 totalI=0
 for uv in ES:
  u,v=uv;cy=cycle(FS,uv);ns=[FS[f] for f in cy]
  Iu=min(dot(n,V[u]) for n in ns)<0<max(dot(n,V[u]) for n in ns)
  Iv=min(dot(n,V[v]) for n in ns)<0<max(dot(n,V[v]) for n in ns);totalI+=Iu+Iv
  n=normal([sub(U[u],U[v]),V[u],V[v]])
  h=dot(n,U[u])
  if h<0:n=tuple(-x for x in n);h=-h
  J=h>0 and all(dot(n,z)<h for j,z in enumerate(U) if j not in uv)
  if J:F2.add((2*u,2*u+1,2*v,2*v+1))
  P=[tuple(x/dot(n,U[u]) for x in n) for n in ns]
  nr=0
  for a,b in product((-1,1),repeat=2):
   Q=clip(P,V[u],a);Q=clip(Q,V[v],b)
   if len(Q)<3 or rank([sub(z,Q[0]) for z in Q[1:]])<2:continue
   mid=tuple(sum(q[k] for q in Q)/len(Q) for k in range(4))
   assert a*dot(mid,V[u])>0 and b*dot(mid,V[v])>0
   edge.add((2*u+(a>0),2*v+(b>0)));nr+=1
  assert nr==1+Iu+Iv+J
  C['exact_crosscopy_sign_regions']+=nr
 assert totalI==len(F3)
 Z=F4|F3|F2
 assert len(Z)==len(F4)+len(F3)+len(F2)
 assert len(Z)==len(edge)-2*len(U)
 return Z,edge,(len(F4),len(F3),len(F2))
def trig(orbits):
 U=[]
 for c,s in orbits:
  for j in range(4):
   U.append((F(3,5)*c,F(3,5)*s,F(4,5)*(c*c-s*s),F(8,5)*c*s));c,s=-s,c
 return U
S=[tuple(F(i==j) for j in range(4)) for i in range(4)]+[tuple(F(-1,2) for _ in range(4))]
X=[tuple(F(sign*(i==j)) for j in range(4)) for i in range(4) for sign in (-1,1)]
T=trig([(F(1),F(0)),(F(3,5),F(4,5))])
models=[]
for name,U,reps in [('simplex5',S,8),('cross8',X,5),('trig8',T,5)]:
 FS=faces(U);assert all(len(f)==4 for f in FS)
 ES=sorted({e for f in FS for e in combinations(f,2)})
 RS={r:[f for f in FS if set(r)<=set(f)] for r in {r for f in FS for r in combinations(f,3)}}
 assert all(len(z)==2 for z in RS.values()) and len(RS)==2*len(FS)
 assert len(FS)==len(ES)-len(U)
 models.append((name,U,FS,ES))
 for trial in range(reps):
  V=rngV(U,FS);pred,E,counts=predict(U,V,FS,ES,RS)
  ep=F(1,2**16)
  for z in range(8):
   P=[p for u,v in zip(U,V) for p in split(u,v,ep)];assert all(dot(p,p)==1 for p in P)
   A=set(faces(P))
   if A==pred:break
   ep/=32
  else:raise AssertionError((name,trial,len(A^pred),counts))
  assert all(len(f)==4 for f in A)
  assert E=={e for f in A for e in combinations(f,2)}
  C['exact_refined_facet_matches']+=len(A);C['exact_refined_edge_matches']+=len(E)
  for typ,count in zip(('1plus1plus1plus1','2plus1plus1','2plus2'),counts):C['type_'+typ]+=count
  C['complete_true_refinements']+=1;C['epsilon_retries']+=z
print(json.dumps(C,indent=2,sort_keys=True),flush=True)
# Separate numerical expectation checks, using analytic spherical perimeter from old faces.
rng=np.random.default_rng(20261229)
for name,U,FS,ES in models:
 m=len(U);UU=np.array(U,float);ff=list(FS);NN=np.array([FS[f] for f in ff],float);NN/=np.linalg.norm(NN,axis=1)[:,None]
 fi={f:k for k,f in enumerate(ff)};perim=0
 groups=[]
 for uv in ES:
  cy=cycle(FS,uv);ix=[fi[f] for f in cy];groups.append(ix)
  for u in uv:
   rad=NN[ix]/(NN[ix]@UU[u])[:,None]-UU[u];rad/=np.linalg.norm(rad,axis=1)[:,None]
   perim+=np.arccos(np.clip(np.sum(rad*np.roll(rad,-1,axis=0),axis=1),-1,1)).sum()
 pred21=perim/(2*np.pi);samples=10000;V=rng.standard_normal((samples,m,4));V-=np.sum(V*UU[None,:,:],axis=2)[:,:,None]*UU[None,:,:]
 sig=np.einsum('smj,fj->smf',V,NN)>0
 M21=np.zeros(samples,int)
 for (u,v),ix in zip(ES,groups):
  for a in (u,v):
   z=sig[:,a,ix];M21+=z.any(axis=1)&~z.all(axis=1)
 print(name,json.dumps({'samples':samples,'expected21':pred21,'mean21':float(M21.mean()),'stderr21':float(M21.std(ddof=1)/math.sqrt(samples)), 'expected_total_facets':len(FS)+m+pred21}),flush=True)

