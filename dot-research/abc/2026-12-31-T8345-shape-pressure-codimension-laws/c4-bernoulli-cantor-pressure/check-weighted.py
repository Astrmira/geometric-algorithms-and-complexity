# Exact weighted-prefix convolution identities, then illustrative pressure roots.
from fractions import Fraction as F
from itertools import product
from collections import defaultdict
checks=0
for D,prob,b,k in [
 ((0,1),(F(1,3),F(2,3)),4,7),
 ((0,1),(F(99,100),F(1,100)),4,5),
 ((0,1,3,4),(F(1,10),F(2,10),F(3,10),F(4,10)),12,3),
 ((0,2,5),(F(1,7),F(2,7),F(4,7)),12,4)]:
    p=dict(zip(D,prob)); assert sum(prob)==1
    W=defaultdict(F)
    for a,c in product(D,repeat=2): W[a+c]+=(p[a]*p[c])**3
    def mass(w):
        t=F(1)
        for x in w:t*=p[x]
        return t
    words=list(product(D,repeat=k)); masses={w:mass(w) for w in words}
    grouped=defaultdict(F)
    for a,c in product(words,repeat=2):
        s=tuple(x+y for x,y in zip(a,c)); grouped[s]+=(masses[a]*masses[c])**3
        checks+=1
    for s,value in grouped.items():
        t=F(1)
        for z in s:t*=W[z]
        assert value==t
    lo,hi=1.,2.
    for _ in range(100):
        a=(lo+hi)/2
        if sum(float(w)**(a/6) for w in W.values())>1:lo=a
        else:hi=a
    alpha=(lo+hi)/2
    print(D,tuple(map(str,prob)),"alpha",format(alpha,'.14f'))
print("Exact weighted representation summands:",checks)
