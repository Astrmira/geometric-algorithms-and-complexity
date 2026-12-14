"""Exact arithmetic controls; not a proof of probabilistic asymptotics."""
from math import isqrt
count=0
for D in [2**16, 2**18-1, 2**19+53, 2**20]:
    a=[2**(2**j) for j in range(6) if 8<=2**(2**j)<=isqrt(D)]
    b=[isqrt(D)]
    while isqrt(b[-1])>=8: b.append(isqrt(b[-1]))
    for menu in (a+[isqrt(D)],b[::-1]):
        assert menu[0]**2<=4096 and 2*menu[-1]**4>=2*D
        for x,y in zip(menu,menu[1:]):
            assert y**2<=2*x**4
        for d in menu:
            r=D//(64*d)
            M=(8*D+5*r-1)//(5*r)+1
            assert 100*d<=M<=207*d
            assert 8*d*r<=D//8
            for t in (0,M//2,M-1):
                y20=8*D+5*r*t
                assert y20+10*r<=19*D
                count+=1
for D,d in [(2**24,64),(2**28,256),(2**32,1024)]:
    b=D//(64*d)
    H=1<<b
    for h in (1<<(b//4), 1<<(3*b//4)):
        A=16*h*d**5
        assert 2*(H//h*h)**2*(H**3//(2*A)*2*A)>=H**5
        assert b*h*d**5*2**(d.bit_length()//4)*100<H**3
        count+=1
print('OK: menu coverage, slot budgets, occupancy tiling, conditioning;',count,'checks')
