from itertools import combinations_with_replacement,product,combinations
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def E(D):return tuple(max(0,x-1) for x in D[1:])+(0,)
def S(D,a,j):return W(D,a)[:j]+D[j:]
def sub(A,B):return all(x<=y for x,y in zip(A,B))
def near(A,B):return sub(E(A),B) and sub(E(B),A)
def main():
 st=defaultdict(int)
 for a in range(2,7):
  for b in range(2,7):
   small=[d+(0,) for d in ideals(a-1,b-1)]
   sup=defaultdict(set)
   for D in small:
    c=[k for k in range(b-1) if D[k]>D[k+1]];C=T(D,a)
    assert T(E(D),a)==E(C)
    for bits in product([0,1],repeat=len(c)):
     d=list(D)
     for k,t in zip(c,bits):d[k]-=t
     w=W(d,a);wt=T(w,a)
     assert E(w)==tuple(d)
     M=[('O',w)]+[('S',w[:j]+D[j:]) for j in range(1,b)]+[('V',T(wt[:j]+C[j:],b)) for j in range(1,a)]
     for kind,z in M:
      assert sub(E(z),D) and sub(D,z)
      assert T(E(z),a)==E(T(z,a))
      sup[(kind,z)].add(D);st[kind+"_erosion_slots"]+=1
   for (k1,M),(k2,N) in combinations(sup,2):
    if k1==k2:continue
    common=bool(sup[(k1,M)]&sup[(k2,N)])
    if common:assert near(M,N);st["cross_support_overlap_pairs"]+=1
    if not near(M,N):assert not common;st["cross_separated_pairs"]+=1
    st["cross_pairs"]+=1
   # All intermediate outer slots in the exceptional top-plateau detour.
   j=b-1
   if j>=2:
    for t in range(1,a):
     M=(a,)+(t,)*(j-1)+(0,)
     for s in range(t,a):
      D0=(t-1,)*j+(0,);Ds=(s,)+(t,)*(j-1)+(0,)
      for i in range(1,j):
       Z=(s,)+(t,)*(i-1)+(t-1,)*(j-i)+(0,)
       V=W(Z,a)
       assert sub(D0,Z) and sub(Z,Ds)
       assert E(V)==Z and sub(Z,M) and sub(M,V) and near(M,V)
       st["extra_outer_interference_slots"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
