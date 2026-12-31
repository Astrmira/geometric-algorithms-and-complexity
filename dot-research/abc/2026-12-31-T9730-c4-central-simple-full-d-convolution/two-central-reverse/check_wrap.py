#!/usr/bin/env python3
"""Independent SU(2) real-angle vs Euclidean radial convolution checks.
Checks the wrap's numerical normalization only; general Lie theorem is cited."""
import math
import random
rng=random.Random(859271)
c=1/(2*math.pi**2)
def j(x):
    return math.sin(x)/x if x else 1
def profile(x,R,m):
    if x>=R:return 0
    return (1-(x/R)**2)**m
N=220
count=0; maxerr=0
for s in (.35,.15,.06):
    for _ in range(3):
        RA=s*(.75+.25*rng.random()); RB=s*(.65+.35*rng.random())
        m=rng.randrange(2,5); n=rng.randrange(2,5)
        for rr in (.15,.35,.55,.75):
            r=rr*(RA+RB)
            E=G=0.
            for i in range(N):
                a=(i+.5)*RA/N
                F=profile(a,RA,m); f=F/(c*j(a))
                for k in range(N):
                    t=-1+(k+.5)*2/N
                    be=math.sqrt(max(0,a*a+r*r-2*a*r*t))
                    bg=math.acos(min(1,max(-1,math.cos(a)*math.cos(r)+math.sin(a)*math.sin(r)*t)))
                    E+= a*a*F*profile(be,RB,n)
                    G+= math.sin(a)**2*f*profile(bg,RB,n)/(c*j(bg))
            E*=2*math.pi*RA/N*2/N
            G*=1/math.pi*RA/N*2/N
            wrap=E/(c*j(r))
            err=abs(G-wrap)/max(abs(wrap),1e-40)
            assert err<.006,(s,RA,RB,r,err)
            maxerr=max(maxerr,err);count+=1
# Exact finite-center label convolution associativity, unrelated to numerical quadrature.
controls=0
for N in (2,3,4,5,6):
    for _ in range(120):
        f=[rng.randrange(20) for j in range(N)]
        g=[rng.randrange(20) for j in range(N)]
        h=[rng.randrange(20) for j in range(N)]
        def conv(a,b): return [sum(a[i]*b[(z-i)%N] for i in range(N)) for z in range(N)]
        assert conv(conv(f,g),h)==conv(f,conv(g,h))
        controls+=1
print(f"SU2 independent spherical-angle/Euclidean radial controls={count}; maximum quadrature relative error={maxerr:.8g}; exact finite-center associativity={controls}; MATCH")
