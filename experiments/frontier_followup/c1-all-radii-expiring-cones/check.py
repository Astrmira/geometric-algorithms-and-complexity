"""Finite arithmetic and eligibility controls for the independent proof."""
from fractions import Fraction as F
from itertools import product
n=0
for i in range(2,65):
    gamma=F(1,i)
    for j in [4,5,8,20,100]:
        eta=gamma/j
        for R in (F(1),F(3,2),F(2)):
            D=eta*gamma/1024
            assert (1-eta)*R-D>=3*R/4
            assert 3*R/4-D>=2*R/3
            assert gamma/64+2*D/(3*R/4)<gamma/32
            assert 2*2*R/3*eta*(gamma/2-gamma/32)-eta**2>=3*gamma*eta/8
            assert 2*D*(2*R+2*D)<gamma*eta/64
            n+=1
print('assignment and radial estimates:',n)
n=0
for T in range(2,6):
    for sizes in product(range(2*T+2),repeat=5):
        if sum(min(T-1,s) for s in sizes)<4*T:continue
        assert max(0,sum(sizes)-T)-sum(max(0,s-T) for s in sizes)>=T
        n+=1
print('light merges:',n)
n=0
for times in product(range(4),repeat=8):
    for T in (2,3,4,5):
        charges=set()
        stored=[]
        for level in range(4):
            for j in range(0,8,2**level):
                live={x for x in range(j,j+2**level) if times[x]>=level}
                if len(live)<T: continue
                if not any(block<=live for block in stored):
                    order=sorted(live,key=lambda x:(times[x],x))
                    block=set(order[-(T//2):])
                    charge=set(order[:T-T//2+1])
                    assert not charges&charge
                    charges.update(charge)
                    stored.append(block)
                assert any(block<=live for block in stored)
        n+=1
print('expiry schedules and thresholds:',n)
