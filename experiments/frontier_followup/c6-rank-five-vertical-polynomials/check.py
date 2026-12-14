from fractions import Fraction as F
from math import comb
A=(19,-4,2,13,-19,9)
B=(-5,-17,-10,-13,3,10)
X=(F(-21,4),F(-319,120),F(-81,920),F(123,104))
masks=set()
for x in X:
    v=[a+x*b for a,b in zip(A,B)]
    order=sorted(range(6),key=v.__getitem__)
    print('order',order)
    assert len(set(v))==6
    for i in range(6):
        for j in range(i,6):
            a=(v[order[i-1]]+v[order[i]])/2 if i else v[order[i]]-1
            b=(v[order[j]]+v[order[j+1]])/2 if j<5 else v[order[j]]+1
            for sign in (1,-1):
                mask=0
                for k,p in enumerate(v):
                    want=sign*(p-a)*(p-b)
                    assert want!=0
                    mask|=int(want>0)<<k
                    for e in range(2,17,2):
                        c=[comb(e,h)*(-p)**(e-h) for h in range(e+1)]
                        assert sign*(a*b*c[e]+(a+b)*c[e-1]/e+c[e-2]/comb(e,2))==want
                masks.add(mask)
    for u,w in [(F(0),F(1)),(F(1,7),F(1,8)),(F(9,13),F(1,12))]:
        t=u+w*(x+6)/8
        assert 0<t<1
        for a,b in zip(A,B):
            assert a-(6+8*u/w)*b+t*(8/w)*b==a+x*b
assert masks==set(range(64))
print('64/64 sign masks, powers 2,4,...,16; affine pullbacks exact')
