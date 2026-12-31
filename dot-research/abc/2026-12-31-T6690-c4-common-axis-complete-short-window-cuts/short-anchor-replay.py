from fractions import Fraction as F
from itertools import combinations_with_replacement,product
def obstruct(S):
 if any(b<a for a,b in S):return (1,0)
 i=min(range(len(S)),key=lambda i:S[i][1]-S[i][0]);a,A=S[i]
 assert A-a<F(1,2)
 T=[]
 for j,(b,B) in enumerate(S):
  lo=-((B-a)//1);hi=(A-b)//1
  if lo>hi:
   k=hi+1
   assert b+k>A and B+k<a+1
   return (2,(i,j,k))
  assert lo==hi
  T.append((b+lo,B+lo,lo))
 j=min(range(len(T)),key=lambda j:min(A,T[j][1]))
 k=max(range(len(T)),key=lambda j:max(a,T[j][0]))
 if min(A,T[j][1])>=max(a,T[k][0]):return (0,None)
 b,B,s=T[j];c,C,t=T[k]
 assert B<c and A<b+1 and C<a+1
 return (3,(j,i,k,-s,t-s))
# Independent modular intersection by endpoints; if any nonempty closed
# intersection of proper arcs, at least one original interval endpoint lies in it.
def contains(I,p):
 a,b=I
 k=(p-a)//1
 return a+k<=p<=b+k
def real(S):
 return any(all(contains(J,p) for J in S) for I in S for p in I)
stock=[(F(a,8),F(a+l,8)) for a in range(8) for l in range(5)]
counts=[0]*4
for n in (2,3,4):
 for S in combinations_with_replacement(stock,n):
  if all(b-a==F(1,2) for a,b in S):continue
  q,_=obstruct(S);counts[q]+=1
  assert (q==0)==real(S),(S,q)
bad=[(F(0),F(1,2)),(F(1,2),F(1)),(F(1,4),F(3,4)),(F(3,4),F(5,4))]
assert not real(bad) and all(real(S) for S in combinations_with_replacement(bad,3))
print('SHORT_ANCHOR exact modulo interval banks',counts,'total',sum(counts),'four-semicircle boundary verified')
