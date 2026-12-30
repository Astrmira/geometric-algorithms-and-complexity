from fractions import Fraction as F
from itertools import combinations
import json
for n in (32,64,128,256):
    refs=0;owners=set();pairs=0
    for i in range(1,n+1):
        shifts=[]
        for j in range(1,n+1):
            k=4*i-j
            if j==i or k==i or k==j or not 1<=k<=n:continue
            nu=lambda x:F(2,15)*(-i*i-x*x+4*i*x)
            if nu(j)<=0:continue
            assert nu(j)==nu(k)
            mu=lambda x:-F(i+x,3)
            assert (mu(j)+mu(k))/2==-i
            shifts.append(mu(k)-mu(j))
            if (i-j)*(i-k)<0:
                refs+=1;owners.add(i)
        assert len(shifts)==len(set(shifts))
        pairs+=len(shifts)*(len(shifts)-1)//2
    print(json.dumps(dict(n=n,reflection_candidates=refs,center_owners=len(owners),distinct_mean_shift_pairs=pairs),separators=(',',':')))
