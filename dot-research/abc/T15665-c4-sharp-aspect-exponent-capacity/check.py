from fractions import Fraction as F
from itertools import product
from math import prod
from bisect import bisect_right
import random,json

def guards(x,S,w):
 q=max(S)+1
 y=[sum(a*x[i+s]for s,a in zip(S,w))for i in range(len(x)-q+1)]
 return list(zip(y,y[1:]))
def pack(V):
 E=[]
 for ids in product(*(range(len(v))for v in V)):
  E.append((sum(v[i][0]for v,i in zip(V,ids)),sum(v[i][1]for v,i in zip(V,ids)),ids))
 out=[];last=None
 for a,b,ids in sorted(E,key=lambda t:t[1]):
  if last is None or a>=last:out.append((a,b,ids));last=b
 return out
def native():
 rng=random.Random(581909);banks=motifs=edges=blocktuples=retained=localwindows=guardmatches=0
 for S in [(0,),(0,1),(0,1,3),(0,2)]:
  w=[F(i,sum(range(1,len(S)+1))) for i in range(1,len(S)+1)]
  k0=max(S)+4
  pi=[]
  for r in range(3):
   x=[F(0)]
   for i in range(k0-1):x.append(x[-1]+F(rng.randrange(1,5),2))
   pi.append(x)
  D=max(x[-1]for x in pi);delta=min(b-a for x in pi for a,b in zip(x,x[1:]))
  for d,A in product((2,3,4),(F(1,2),F(2),F(10))):
   n=20 if d==2 else 8 if d==3 else 5
   H=A*delta*k0**(d-1)*n**(d-1)/4
   while H<=D+delta:
    n+=1;H=A*delta*k0**(d-1)*n**(d-1)/4
   Q=n**(d+1);k=n*k0+2;W=d*D;N=n**d
   for rep in range(2):
    T=[H*(1+F(rng.randrange(Q),Q-1))for _ in range(d)]
    blocks=[];actual=[];local=[]
    for j in range(d):
     B=[rng.choice(pi)for _ in range(n)];blocks.append(B)
     x=[u*T[j]+v for u,X in enumerate(B)for v in X]
     x.extend([x[-1]+delta]);x.extend([x[-1]+delta])
     gs=[b-a for a,b in zip(x,x[1:])]
     assert len(x)==k and min(gs)>=delta and max(gs)/min(gs)<=A*k**(d-1)
     V=guards(x,S,w);actual.append(V);L=[guards(X,S,w)for X in B];local.append(L)
     for u,Z in enumerate(L):
      for i,(a,b)in enumerate(Z):
       assert V[u*k0+i]==(u*T[j]+a,u*T[j]+b)
       guardmatches+=1
     motifs+=1
    U=sorted((sum(u_j*T_j for u_j,T_j in zip(u,T)),u)for u in product(range(n),repeat=d))
    X=[p for p,u in U];e=sum(bisect_right(X,x+W)-i-1 for i,x in enumerate(X))
    P=[];end=None
    for x,u in U:
     if end is None or x>end:P.append((x,u));end=x+W
    assert len(P)>=F(N*N,N+2*e)
    edges+=e;blocktuples+=len(U);retained+=len(P)
    # Each local tuple has at most 3^4 distinct motif identities; cache its local maximum pack.
    cache={};packed=[]
    for x,u in P:
     ids=tuple(pi.index(blocks[j][z])for j,z in enumerate(u))
     if ids not in cache:cache[ids]=pack([local[j][z]for j,z in enumerate(u)])
     for a,b,ix in cache[ids]:
      # Actual full intervals and true translations, every local pack uses internal guards.
      y=sum(actual[j][z*k0+i][0]for j,(z,i)in enumerate(zip(u,ix)))
      zsum=sum(actual[j][z*k0+i][1]for j,(z,i)in enumerate(zip(u,ix)))
      assert (y,zsum)==(x+a,x+b)
      packed.append((y,zsum));localwindows+=1
    packed.sort();assert all(a<b for a,b in packed)and all(packed[i][1]<=packed[i+1][0]for i in range(len(packed)-1))
    # Necessary upper: actual min and max gap ratio at most C k^(d−1), but the true pack may be smaller.
    assert len(packed)<=A*k**(d-1)*(k-1)
    banks+=1
 return dict(actual_banks=banks,motifs=motifs,block_tuple_count=blocktuples,actual_conflict_edges=edges,retained_block_tuples=retained,local_windows_globally_disjoint=localwindows,exact_guard_translation_identities=guardmatches)

def shells():
 tests=0
 for d in range(2,10):
  c=2*d*3**(d-1)
  for r in range(1,100):
   assert (2*r+1)**d-(2*r-1)**d<=c*r**(d-1)
   tests+=1
  for n in range(2,40):
   assert sum(r**(d-2)for r in range(1,n))<=n**(d-1)
   tests+=1
 return tests
def anti():
 tests=0
 for H,Q,r,z in product((F(1),F(7,3),F(13)),(2,3,5,11,33),(1,2,4,9),range(-30,11,2)):
  W=F(3,2)
  G=[H*(1+F(i,Q-1))for i in range(Q)]
  a=F(sum(abs(z+r*t)<=W for t in G),Q)
  assert a<=2*W/(H*r)+F(1,Q);tests+=1
 return tests
def check():return dict(physical=native(),shell_integer_controls=shells(),anti_concentration_exact_controls=anti())
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
