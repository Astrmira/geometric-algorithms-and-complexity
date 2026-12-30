import itertools,math,json,os
from fractions import Fraction as Q
assert __debug__
DIR=os.path.dirname(os.path.abspath(__file__))
def mask(K):return sum(1<<i for i in K)
PERM={}
for n in range(1,6):
    PERM[n]=[(p,(-1 if sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))%2 else 1)) for p in itertools.permutations(range(n))]
def det(A):
    s=0
    for p,sign in PERM[len(A)]:
        z=sign
        for i,j in enumerate(p):z*=A[i][j]
        s+=z
    return s
def cofactor(R):
    n=len(R[0])
    return [(-1 if k%2 else 1)*det([[r[j] for j in range(n) if j!=k] for r in R]) for k in range(n)]
def strict_bank(R,ins=16):
    # Every admissible weak kernel ray is listed; OR of strictly signed
    # labels on these rays verifies every required strict inequality.
    n=len(R);N=(1<<n)-1;G={};sup=0
    assert any(det([R[i] for i in K]) for K in itertools.combinations(range(n),5))
    for K in itertools.combinations(range(n),4):
        u=cofactor([R[i] for i in K])
        if not any(u):continue
        sup+=1
        h=[sum(x*y for x,y in zip(r,u)) for r in R]
        I=mask(i for i,v in enumerate(h) if v>0);J=mask(i for i,v in enumerate(h) if v<0)
        for A,B in ((I,J),(J,I)):
            if A.bit_count()>3 or A>>ins:continue
            Z=(N^(A|B))&((1<<ins)-1)
            for L in itertools.combinations([i for i in range(ins) if Z>>i&1],3-A.bit_count()):
                t=A|mask(L);G[t]=G.get(t,0)|A|B
    return sorted(t for t,z in G.items() if z==N),sup
def solve(A,b):
 n=len(A);R=[[Q(x) for x in r]+[Q(y)] for r,y in zip(A,b)]
 assert all(len(r)==n+1 for r in R)
 for j in range(n):
  k=next((i for i in range(j,n) if R[i][j]),None);assert k is not None
  R[j],R[k]=R[k],R[j];x=R[j][j];R[j]=[a/x for a in R[j]]
  for i in range(n):
   if i!=j and R[i][j]:
    x=R[i][j];R[i]=[a-x*b for a,b in zip(R[i],R[j])]
 return [r[-1] for r in R]
def nullspace(A):
 R=[[Q(x) for x in r] for r in A];d=len(R[0]);piv=[];k=0
 for j in range(d):
  i=next((i for i in range(k,len(R)) if R[i][j]),None)
  if i is None:continue
  R[k],R[i]=R[i],R[k];x=R[k][j];R[k]=[a/x for a in R[k]]
  for i in range(len(R)):
   if i!=k and R[i][j]:
    x=R[i][j];R[i]=[a-x*b for a,b in zip(R[i],R[k])]
  piv.append(j);k+=1
 out=[]
 for j in range(d):
  if j in piv:continue
  x=[Q(0)]*d;x[j]=Q(1)
  for k,i in enumerate(piv):x[i]=-R[k][j]
  assert all(sum(x*y for x,y in zip(x,r))==0 for r in A)
  out.append(x)
 return out
def witnesses(R):
 n=len(R);N=(1<<n)-1;D={}
 for K in itertools.combinations(range(n),4):
  u=cofactor([R[i] for i in K]);g=math.gcd(*u)
  if not g:continue
  u=[x//g for x in u];sc=[sum(x*y for x,y in zip(r,u)) for r in R]
  for h in (-1,1):
   I=mask(i for i,x in enumerate(sc) if h*x>0);J=mask(i for i,x in enumerate(sc) if h*x<0)
   if I>>16 or I.bit_count()>3:continue
   Z=(N^(I|J))&((1<<16)-1)
   for K0 in itertools.combinations([i for i in range(16) if Z>>i&1],3-I.bit_count()):
    t=I|mask(K0);D.setdefault(t,[]).append((I|J,[h*x for x in u]))
 W={}
 for t,L in D.items():
  c=0;v=[Q(0)]*5
  while c!=N:
   m,u=max(L,key=lambda q:(q[0]&~c).bit_count())
   if not m&~c:break
   c|=m;d=max(map(abs,u));v=[a+Q(x,d) for a,x in zip(v,u)]
  if c!=N:continue
  d=math.lcm(*(x.denominator for x in v));v=[int(x*d) for x in v];g=math.gcd(*v);v=[x//g for x in v]
  assert all((1 if t>>i&1 else -1)*sum(x*y for x,y in zip(v,r))>0 for i,r in enumerate(R))
  W[t]=v
 return W
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def matvec(A,x):return [dot(r,x) for r in A]
def transpose(A):return [list(x) for x in zip(*A)]
def matmul(A,B):return [matvec(transpose(B),r) for r in A]
def tver(P,B):
 A=[[Q(0)]*16 for _ in range(16)];b=[Q(1)]*4+[Q(0)]*12
 for j,K in enumerate(B):
  for i in K:A[j][i]=Q(1)
 for j in range(1,4):
  for k in range(4):
   for i in B[0]:A[4+4*(j-1)+k][i]=P[i][k]
   for i in B[j]:A[4+4*(j-1)+k][i]=-P[i][k]
 w=solve(A,b);assert all(x>0 for x in w)
 c=[sum(w[i]*P[i][j] for i in B[0]) for j in range(4)]
 for K in B:
  assert sum(w[i] for i in K)==1 and all(sum(w[i]*P[i][j] for i in K)==c[j] for j in range(4))
 return c,w
def sqrt_positive(a,b,q):
 # Exact sign of a+b*sqrt(q), q>0, including cancellation.
 assert q>0
 if a>=0 and b>=0:return a>0 or b>0
 if a<=0 and b<=0:return False
 if a>0:return a*a>b*b*q
 return b*b*q>a*a
def direction_signs(V,G):
 S={};d=[math.lcm(*(x.denominator for x in v)) for v in V];R=[[int(x*q) for x in v] for v,q in zip(V,d)]
 for K in itertools.combinations(range(16),4):
  f=mask(K);z=det([R[i] for i in K]);assert bool(z)!=any(f&m==m for m in G)
  S[K]=(z>0)-(z<0)
 return S
def check_part(P,W,G):
 c,w=tver(P,G);d=1-dot(c,c);assert d>0
 b=[2*z/d for z in c]
 B=[[Q(i==j)/d+b[i]*b[j]/4 for j in range(4)] for i in range(4)]
 y=[[a-q for a,q in zip(p,c)] for p in P]
 D=[1-dot(b,z)/2 for z in y];assert all(z>0 for z in D)
 Z=[[a/z for a in y0] for y0,z in zip(y,D)]
 assert all(dot(z,matvec(B,z))==1 for z in Z)
 for K in G:assert all(sum(w[i]*D[i]*Z[i][j] for i in K)==0 for j in range(4))
 # Annihilators of the transformed block spans give fixed coordinates.
 L=[];inds=[]
 for K in G:
  A=nullspace([Z[i] for i in K]);assert len(A)==5-len(K)
  inds.append(list(range(len(L),len(L)+len(A))));L+=A
 assert len(L)==4 and det(L)!=0
 Li=transpose([solve(L,[Q(i==j) for i in range(4)]) for j in range(4)])
 assert matmul(L,Li)==[[Q(i==j) for j in range(4)] for i in range(4)]
 Qm=matmul(matmul(transpose(Li),B),Li);assert Qm==transpose(Qm)
 assert all(det([r[:k] for r in Qm[:k]])>0 for k in range(1,5))
 X=[matvec(L,z) for z in Z]
 assert all(dot(x,matvec(Qm,x))==1 for x in X)
 S=[w[i]*D[i] for i in range(16)]
 V=[[S[i]*a for a in X[i]] for i in range(16)]
 for K,I in zip(G,inds):
  assert all(V[i][j]==0 for i in K for j in I)
  assert all(sum(V[i][j] for i in K)==0 for j in range(4))
  assert all(dot(V[i],matvec(Qm,V[i]))==S[i]*S[i] for i in K)
 scores={}
 for t,h in W.items():
  beta=h[4]+dot(h[:4],c);a=[x+beta*z/2 for x,z in zip(h[:4],b)]
  a=matvec(transpose(Li),a);scores[t]=(a,beta)
  for i,p in enumerate(X):
   s=1 if t>>i&1 else -1
   assert s*(dot(a,p)+beta)>0
 # Force a nonradial small exact direction perturbation in a block of rank>=2,
 # keeping its direction sum identically zero, and re-normalize on the same SPD quadric.
 j=next(j for j,K in enumerate(G) if len(K)>=3);K=G[j];i=K[0];k=K[-1]
 coord=next(p for p in range(4) if p not in inds[j] and any(v and q!=p for q,v in enumerate(V[i])))
 zeros=[mask(K0) for K0 in G if len(K0)<5];orig=direction_signs(V,zeros)
 step=abs(V[i][next(q for q,v in enumerate(V[i]) if v)])/1000
 for attempt in range(100):
  U=[v[:] for v in V];U[i][coord]+=step;U[k][coord]-=step
  norms=[dot(v,matvec(Qm,v)) for v in U];assert all(q>0 for q in norms)
  ok=True
  for t,(a,beta) in scores.items():
   for j0,(v,q) in enumerate(zip(U,norms)):
    s=1 if t>>j0&1 else -1
    if not sqrt_positive(s*dot(a,v),s*beta,q):ok=False;break
   if not ok:break
  if ok:
   try:new=direction_signs(U,zeros)
   except AssertionError:new={}
   if new==orig:break
  step/=2
 else:raise AssertionError('did not find strict preserving perturbation')
 for K0,I in zip(G,inds):
  assert all(U[i0][j0]==0 for i0 in K0 for j0 in I)
  assert all(sum(U[i0][j0] for i0 in K0)==0 for j0 in range(4))
 assert any(U[i][j0]*V[i][h]!=U[i][h]*V[i][j0] for j0,h in itertools.combinations(range(4),2))
 # No two rays coincide positively; exact stereographic pole also stays distinct by strict cap witnesses + direct ray checks.
 for a0,q in enumerate(U+[X[16]]):
  for r in (U+[X[16]])[:a0]:
   p=next(j0 for j0,z in enumerate(q) if z)
   if r[p]:
    k0=r[p]/q[p];assert k0<=0 or any(a*k0!=b for a,b in zip(q,r))
 for t,(a,beta) in scores.items():assert dot(a,X[16])+beta<0
 return {'sizes':sorted(map(len,G)),'centerInside':True,'metricSPD':True,'projectiveAndCoordinateSignChecks':len(scores)*17,'perturbedInscribedSignChecks':len(scores)*17,'perturbedRank4SignChecks':len(orig),'halvings':attempt,'changedDirection':i,'compensatingDirection':k,'polePreserved':True}
if __name__=='__main__':
 z=json.load(open(os.path.join(DIR,'input.json')));K=z['physicalScale']
 R=[[2*K*x for x in p]+[sum(x*x for x in p)-K*K,sum(x*x for x in p)+K*K] for p in z['P']]+[[0,0,0,1,1]]
 P=[[Q(r[i],r[4]) for i in range(4)] for r in R];W=witnesses(R);assert len(W)==208
 O=[]
 for G in z['partitions']:
  o=check_part(P,W,G);O.append(o);print(json.dumps(o),flush=True)
 print(json.dumps({'MATCH':True,'actualProfiles':len(O),'actualCapWitnesses':len(W),'transformedPlusPerturbedStrictComparisons':sum(o['projectiveAndCoordinateSignChecks']+o['perturbedInscribedSignChecks'] for o in O),'allDirectionRank4SignsChecked':sum(o['perturbedRank4SignChecks'] for o in O)}),flush=True)
