from fractions import Fraction as F
from itertools import product
# Each same-digit allowed interval (q*3/p)*3^m times [99/100,1]
# must stay well outside both difference-mantissa bands.
bands=[(F(2,3)-F(1,45),F(2,3)+F(1,45)),(F(8,9)-F(1,45),1+F(1,45))]
ds=[]
for p,q,m,(l,r) in product([4,8],[1,2],range(-4,5),bands):
    v=F(3*q,p)*F(3)**m
    ds.append(max(l-v,v*F(99,100)-r))
assert min(ds)>F(1,20)
print('same-digit smallest normalized gap:',min(ds))
assert F(16,15)*8/16<F(99,100)
assert 4*(2-F(1,15))>F(6,16)
# Direct check of the near-equality multiplicities for different radices
for rad in ((3,2,5,3),(2,4,3,7),(12,6,2)):
    hs=[0]; es=set(); B=1
    for m in rad:
        es.add(B); es.update(3**(j+1)*B for j in range(m))
        hs=[h+3**j*B for h in hs for j in range(m)]
        B*=16*3**(m-1)
    assert min(y-x for x,y in zip(sorted(hs),sorted(hs)[1:]))>=2
    assert all(y>=3*x for x,y in zip(sorted(es),sorted(es)[1:]))
    for p,q in product([4,8],[1,2]):
        vals=sorted((p*h-q*e,e) for h in hs for e in es)
        for i,(v,e) in enumerate(vals):
            j=i+1
            while j<len(vals) and vals[j][0]-v<=20:
                f=vals[j][1]
                assert max(e,f)<max(1000,100*min(e,f))
                j+=1
    print('radices',rad,'input size',len(hs),'distance exponents',len(es))
