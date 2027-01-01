from itertools import combinations,product,permutations
from fractions import Fraction as F
# Arbitrary raw endpoint overlap partial matching across two motifs.
# Within each motif four helper endpoint clusters and any pairing.
pairings=[((0,1),(2,3)),((0,2),(1,3)),((0,3),(1,2))]
patterns=cycles=coincident=0
for a in range(1,5):
  for I in combinations(range(4),a):
    for J in combinations(range(4),a):
      for perm in permutations(J):
        P=dict(zip(I,perm))
        if a<=3:
          missing1=set(range(4))-set(P);missing2=set(range(4))-set(P.values())
          assert missing1 and missing2
          for M,N in product(pairings,repeat=2):
            x=next(iter(missing1));y=next(iter(missing2))
            assert sum(x in d for d in M)==1 and sum(y in d for d in N)==1
            patterns+=1
        else:
          for M,N in product(pairings,repeat=2):
            A={frozenset(P[x] for x in e) for e in M};B={frozenset(e) for e in N}
            if A==B:coincident+=1
            else:
              assert not A&B and len(A|B)==4
              d={x:sum(x in e for e in A|B) for x in range(4)}
              assert set(d.values())=={2}
              cycles+=1
# Same-line parameter map Jacobian exact: B=(t,a*t+b), C=(s,a*s+b).
def det(A):
    A=[list(map(F,r)) for r in A];z=F(1)
    for j in range(len(A)):
      p=next((i for i in range(j,len(A)) if A[i][j]),None)
      if p is None:return F(0)
      if p!=j:A[p],A[j]=A[j],A[p];z=-z
      z*=A[j][j]
      for i in range(j+1,len(A)):
        f=A[i][j]/A[j][j];A[i]=[x-f*y for x,y in zip(A[i],A[j])]
    return z
jac=0
for a,b,t,s in product(range(-2,3),repeat=4):
    M=[[0,0,1,0],[t,1,a,0],[0,0,0,1],[s,1,0,a]]
    assert abs(det(M))==abs(t-s)
    # Two independent line maps, retain parameters (b,t,d,s)
    assert abs(det([[0,1,0,0],[1,a,0,0],[0,0,0,1],[0,0,1,b]]))==1
    jac+=1
# Critical scaling of same-label crossed-pair cycle after line-grid.
sc=0
for k in range(2,32):
    n=F(k**3);H=F(1,k**4);S=n**3*H**2;L=S**4*H
    assert L==1 and S**4*H**3*H**-2==L
    for a in range(1,4):assert S**(8-a)*H**2==L**2/S**a
    sc+=4
print("MATCH",patterns,cycles,coincident,jac,sc)
