#!/usr/bin/env python3
from fractions import Fraction as F
import itertools,json,random,math
rng=random.Random(20261230)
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
    a=A[i][j]*d-A[i][k]*A[k][j]
    assert a%p==0;A[i][j]=a//p
  for i in range(k+1,n):A[i][k]=0
  p=d
 return sg*A[-1][-1]
def sign(n):return (n>0)-(n<0)
def ds(C,S):return sign(det([[C[j][i] for j in S] for i in range(5)]))
def parity(S):return -1 if sum(a>b for i,a in enumerate(S) for b in S[i+1:])%2 else 1
def cyclic_adj(S):
 S=sorted(S);return {tuple(sorted((a,b))) for a,b in zip(S,S[1:]+S[:1]) if a!=b}
def one(n,mode):
 N=n+2;r=n-3;order=list(range(n));rng.shuffle(order);rank={i:j for j,i in enumerate(order)}
 sig=[(1 if mode==1 else -1 if mode==2 else rng.choice([-1,1])) for j in range(r)]
 # Exact homogeneous primal realization dual to the two independent
 # infinitesimal Gale extensions (row scales cleared).
 B=2**16;D=B**(r+6);U=B**(r-1);V=D**(r-1)
 C=[]
 for i in range(n):
  j=rank[i];u=-sig[j]*B**(r-1-j) if j<r else 0;v=D**(r-2-j) if j<r-1 else 0
  C.append([1,i,i*i,u,v])
 C.extend([[0,0,0,U,V],[0,0,0,0,V]])
 # Direct ordinary sites and their actual inscribed sphere lift.
 L=2**((1000*(n+1)**8).bit_length()+2);sites=[]
 for i in range(n):
  j=rank[i];u=-sig[j]*L**(r-j) if j<r else 0;sites.append((i,i*i,u))
 sites.append((0,0,L**(r+1)))
 E=[];sphere=[]
 for xyz in sites:
  z=sum(a*a for a in xyz);E.append([1,*xyz,z])
  point=tuple([F(2*a,1+z) for a in xyz]+[F(z-1,z+1)])
  assert sum(v*v for v in point)==1;sphere.append(point)
 E.append([0,0,0,0,1]);sphere.append((F(0),F(0),F(0),F(1)));assert len(set(sphere))==N
 # Independent exact all-five chirotope comparison. The sign of the
 # stereographic homogeneous transformation is positive: det=16.
 ch={}
 for S in itertools.combinations(range(N),5):
  a=ds(C,S);b=ds(E,S);assert a!=0 and a==b;ch[S]=a
 # Direct support test for every four-subset of physical sphere labels.
 facets=[];rankcheck=0
 for F4 in itertools.combinations(range(N),4):
  sg=0;ok=True
  for x in range(N):
   if x in F4:continue
   S=F4+(x,);z=parity(S)*ch[tuple(sorted(S))]
   if sg and sg!=z:ok=False;break
   sg=z
  if ok:facets.append(F4)
 pairs=set(p for f in facets for p in itertools.combinations(f,2))
 assert len(facets)==N*(N-3)//2 and len(pairs)==N*(N-1)//2
 G=set();tail=set(range(n));color={};neighbors={}
 for i in order:
  G|=cyclic_adj(tail)
  neighbors[i]=set(j for e in cyclic_adj(tail) if i in e for j in e if j!=i)
  tail.remove(i)
 assert len(G)==2*n-3
 for i in reversed(order):
  used={color[j] for j in neighbors[i] if j in color};color[i]=next(c for c in range(3) if c not in used)
 assert all(color[i]!=color[j] for i,j in G)
 # Verify noncrossing independently.
 for (a,b),(c,d) in itertools.combinations(G,2):
  if len({a,b,c,d})<4:continue
  assert not (a<c<b<d or c<a<d<b)
 types=[0,0,0]
 for f in facets:
  k=sum(x>=n for x in f);types[k]+=1
  old=sorted([i for i in f if i<n],key=rank.get)
  e=tuple(sorted(old[-2:]));assert e in G
  if k<2:tail={i for i in range(n) if rank[i]>rank[old[1-k]]}
  else:tail=set(range(n))
  assert e in cyclic_adj(tail)
 cls=[[i for i in range(n) if color[i]==c] for c in range(3)]
 I=set(max(cls,key=len)+[n,n+1]);assert len(I)>=math.ceil(n/3)+2 and not any(set(f)<=I for f in facets)
 # Existing colors extended with two arbitrary new colors still valid.
 color[n]=0;color[n+1]=0;assert all(len(set(color[i] for i in f))>1 for f in facets)
 return dict(N=N,mode=mode,lex_signature=sum(sig),determinants=len(ch),facets=len(facets),facet_types=types,complete_edges=len(pairs),outerplanar_edges=len(G),independent_certificate=len(I),max_physical_bits=max(max(abs(v.numerator).bit_length(),v.denominator.bit_length()) for p in sphere for v in p))
for n in [4,6,8,11,15,20]:
 for mode in [0,1,2]:print(json.dumps(one(n,mode),sort_keys=True),flush=True)
