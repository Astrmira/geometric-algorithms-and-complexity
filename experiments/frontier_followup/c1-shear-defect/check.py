from itertools import product
from fractions import Fraction as F

assert ((F(2,3)**7)+F(3,2))/2 < 1 and 2*F(2,3)**7 < F(1,2)
assert F(1,108)-F(6,2000)>F(1,200)
counts = {(i,j):0 for i,j in product(range(4),repeat=2)}
for a,b in product(range(4),repeat=2):
    for i,j in counts:
        counts[i,j]+=int(i!=a and j!=b)
assert set(counts.values()) == {9}
assert F(16,9*16*12)==F(1,108)
steps=0
for d in (18000,19001,32001,48000):
    D=(3*d+1)*d
    for h,k,G,u,n in product((d//4+1,d//3),((2*d+2)//3,3*d//4),(D//2+1,2*D//3),((45*d+99)//100,55*d//100),((d+999)//1000,d//900)):
        assert h+2<k and d-k+2<d-h
        s=u+1
        for x,y in ((h,k),(k,h)):
            for a,c,prev in ((n,2*n,u),(4*n,5*n,u+3*n)):
                i,j=x,y
                g=G+s*i
                for sig in (s+a,-s-c,-s-a-c):
                    v=abs(sig)-1
                    assert v-prev>=n and 45*d<=100*v<=57*d
                    prev=v
                    intercept=g-sig*i
                    assert -D<=intercept<=3*D
                    assert all(0<=intercept+sig*w<2*D for w in [1,d-1])
                    i,j=j,i
                    g=intercept+sig*i
                    steps+=1
                assert i==y and g==G+s*y
checks=0
for L,M in product(range(6,60),range(2,8)):
    # Arbitrary variable spacings; groups ordered by increasing scalar.
    intervals=[(i*i*4,i*i*4+1) for i in range(L)]
    enlarged=[(intervals[max(i-M,0)][0],intervals[min(i+M,L-1)][1]) for i in range(L)]
    for t,_ in intervals:
        assert sum(a<=t<=b for a,b in enlarged)<=2*M+1
    for i in range(M,L-M):
        lo,hi=enlarged[i]
        assert sum(lo<=a and b<intervals[i-1][0] for a,b in intervals)>=M-1
        assert sum(intervals[i+1][1]<a and b<=hi for a,b in intervals)>=M-1
        checks+=2
print('private multiplicity',set(counts.values()),'bridge steps',steps,'foot checks',checks)
