from itertools import combinations,product
from collections import Counter
from math import gcd
import json
P=list(product((-1,1),repeat=4));N=16;ALL=(1<<N)-1
def det(A):
 if len(A)==1:return A[0][0]
 return sum((-1)**j*A[0][j]*det([r[:j]+r[j+1:] for r in A[1:]]) for j in range(len(A)) if A[0][j])
# Independent full-dimension table by literal affine 5-det.
rank5=bytearray(1<<N);rank4=bytearray(1<<N)
for I in combinations(range(N),5):
 if det([[1,*P[i]] for i in I]):rank5[sum(1<<i for i in I)]=1
for I in combinations(range(N),4):
 A=[[1,*P[i]] for i in I]
 if any(det([r[:j]+r[j+1:] for r in A]) for j in range(5)):rank4[sum(1<<i for i in I)]=1
for i in range(N):
 for x in range(1<<N):
    if x>>i&1:rank4[x]|=rank4[x^(1<<i)];rank5[x]|=rank5[x^(1<<i)]
# Independent literal normal enumeration. Differences of cube sites divided by 2
# belong to {-1,0,1}^4; a 3-row cofactor normal has components of absolute
# value <=3^(3/2)<6 by Hadamard, so every primitive normal lies in this box.
H=set()
for w in product(range(-5,6),repeat=4):
 if not any(w) or next(x for x in w if x)<0 or gcd(*w)!=1:continue
 proj=[sum(x*y for x,y in zip(p,w)) for p in P]
 for c in set(proj):
    Z=sum(1<<i for i,s in enumerate(proj) if s==c)
    if not rank4[Z]:continue
    U=sum(1<<i for i,s in enumerate(proj) if s>c);V=ALL^Z^U
    H.add((Z,min(U,V),max(U,V)))
counts=Counter();worst=Counter();pairs=0;full=good=Fcount=0
for S in range(1<<N):
 if not rank5[S]:continue
 full+=1;F=set()
 for Z,U,V in H:
    if ((S&U)==0 or (S&V)==0) and rank4[S&Z]:
       f=S&Z
       if f.bit_count()==4:break
       F.add(f)
 else:
    good+=1;k=S.bit_count();counts[k]+=1;Fcount+=len(F)
    # Find actual hitting size ≤2 by literal mask intersections, no independence DP.
    common=S
    for f in F:common&=f
    if common:tau=1
    else:
       tau=0
       for i,j in combinations([x for x in range(N) if S>>x&1],2):
          pairs+=1
          if all(f&((1<<i)|(1<<j)) for f in F):tau=2;break
       assert tau==2
    worst[k]=max(worst[k],tau)
assert full==60879 and good==1321 and len(H)==140 and Fcount==12128
assert all(v==2 for v in worst.values())
print(json.dumps({'hyperplanes':len(H),'full_dimension_subsets':full,'no_simplex_subsets':good,'facets':Fcount,'counts_by_n':dict(counts),'max_tau_by_n':dict(worst),'literal_two_vertex_tests':pairs},indent=2))
