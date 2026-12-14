from fractions import Fraction as F
from itertools import permutations, product
n=0
for d in range(2,9):
  for B in range(1,80):
    K=12*(4*d)**d
    m=B*K//2
    assert m*F(1,(4*d)**d)>=2*B
    for v in range(B-B//d):
      assert F(B-v,4*B)>=F(1,4*d)
      assert B-B//d+d*(B//d)<=2*B
      n+=1

m=0
for L in range(1,60):
  for s in range(3*L):
    for t in range(s+2*L,6*L+1):
      j=((s+L-1)//L)*L
      assert s<=j and j+L<=t
      m+=1

# Fix all coordinates of two revealed labels in two independent equipartitions.
one=list(set(permutations([0,0,1,1])))
for a0,a1 in product((0,1),repeat=2):
  A=[p for p in one if p[:2]==(a0,a1)]
  for b0,b1 in product((0,1),repeat=2):
    B=[p for p in one if p[:2]==(b0,b1)]
    for a,b in product((0,1),repeat=2):
      frac=F(sum(p[2]==a and q[2]==b for p,q in product(A,B)),len(A)*len(B))
      assert frac==F(2-int(a==a0)-int(a==a1),2)*F(2-int(b==b0)-int(b==b1),2)
print(n,'exact greedy capacity checks;',m,'interval alignments; 64 conditional tuple laws')
