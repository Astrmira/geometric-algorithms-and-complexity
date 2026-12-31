from fractions import Fraction as F
from itertools import product
from math import ceil
import random
rng=random.Random(10722)
triples=0; choices=0; endpoint_checks=0
for A in (F(3),F(7),F(11,2)):
    b=4*A+4
    for eps in (F(1,2),F(1,9)):
        k=eps/16
        K=ceil(b/k)+1
        # h=1 by scaling; deterministic shifted full grid centers z=(l+j/K)b.
        # Rather than looping all shifts, the union is the b/K lattice.
        for i in range(150):
            p=F(rng.randrange(-100000,100000),997)
            a=eps+(A-eps)*F(rng.randrange(1001),1000)
            d=eps+(A-eps)*F(rng.randrange(1001),1000)
            l=p-a; r=p+d
            m=round(p*K/b)
            j=m%K; ell=(m-j)//K
            z=(ell+F(j,K))*b
            assert 0<=j<K and abs(p-z)<=k/2
            assert z-b/2<l<p<r<z+b/2
            assert z-(A+2*k)<=l<=z-(eps-2*k)
            assert z+(eps-2*k)<=r<=z+(A+2*k)
            assert abs(p-z)<k and p-l>=eps and r-p>=eps
            assert max(abs(z-b/2-p),abs(z+b/2-p))<b
            # The two further points are by construction outside radius b at p.
            stock=[p-b-F(1,17),l,p,r,p+b+F(1,17)]
            in_cell=[x for x in stock if z-b/2<=x<z+b/2]
            assert in_cell==[l,p,r]
            assert min(p-l,r-p)>=eps/2
            triples+=1; choices+=K
            endpoint_checks+=len(stock)
# Witness count identity for separated actual neighborhoods: ordered distinct
# witness assignments factor when endpoint neighborhoods are disjoint.
witness_checks=0
for na,nb,nc,nd in product(range(1,5),repeat=4):
    A1=range(na); A2=range(na,na+nb); A3=range(na+nb,na+nb+nc); A4=range(na+nb+nc,na+nb+nc+nd)
    actual=[t for t in product(A1,A2,A3,A4) if len(set(t))==4]
    assert len(actual)==na*nb*nc*nd
    witness_checks+=len(actual)
print("MATCH",triples,choices,endpoint_checks,witness_checks)
