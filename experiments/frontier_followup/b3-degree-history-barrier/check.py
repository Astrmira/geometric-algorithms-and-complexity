from itertools import product,permutations,combinations
from fractions import Fraction as F
from collections import Counter
from math import comb
import json
p=F(13,25);q=1-p
f=(F(0),F(25,13),F(25,169),F(3925,2197))
for d in range(3):
 for z in product((0,1),repeat=d):
    assert sum(p**sum(u)*q**(3-d-sum(u))*f[sum(z)+sum(u)] for u in product((0,1),repeat=3-d))==1
def alloc(n,label,slots):
    A={0:Counter(),1:Counter()};H={0:Counter(),1:Counter()}
    for seq in product(range(n),repeat=3*slots):
       counts=tuple(seq.count(i) for i in range(n))
       h=sum(label[i] for i in seq)
       w=F(1)
       for k in range(0,len(seq),3):w*=f[sum(label[i] for i in seq[k:k+3])]
       A[0][h,counts]+=1;A[1][h,counts]+=w
       H[0][h]+=1;H[1][h]+=w
    checked=0
    for (h,d),x in A[0].items():
       if H[1][h]:
           assert F(x,H[0][h])==A[1][h,d]/H[1][h];checked+=1
    return checked
a=alloc(4,(0,0,1,1),2)+alloc(5,(0,0,0,1,1),2)
nperm=0
for seq in ((0,0,1,1,2,3),(0,0,0,1,1,2),(0,0,0,0,1,2),(0,1,2,3,4,5)):
    E=list(combinations(range(3),2))+list(combinations(range(3,6),2))
    s=t=u=0
    for P in permutations(seq):
       n=sum(P[i]==P[j] for i,j in E)
       s+=n;t+=n*(n-1);u+=1
    T=sum(seq.count(x)*(seq.count(x)-1) for x in set(seq))
    assert F(s,u)==len(E)*F(T,len(seq)*(len(seq)-1))
    # Ordered pairs which share one abstract endpoint require all three IDs equal.
    N3=sum(seq.count(x)*(seq.count(x)-1)*(seq.count(x)-2) for x in set(seq))
    dis=sum(1 for a in E for b in E if len(set(a)|set(b))==4)
    share=sum(1 for a in E for b in E if len(set(a)|set(b))==3)
    N4=sum(seq.count(x)*(seq.count(x)-1)*(seq.count(x)-2)*(seq.count(x)-3) for x in set(seq))
    Td=sum(seq.count(x)*(seq.count(x)-1)*seq.count(y)*(seq.count(y)-1) for x in set(seq) for y in set(seq) if x!=y)
    assert F(t,u)==share*F(N3,6*5*4)+dis*F(N4+Td,6*5*4*3)
    nperm+=u
print(json.dumps(dict(conditional_degree_outcomes=a,permutation_controls=nperm),sort_keys=True))
