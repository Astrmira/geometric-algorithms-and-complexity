from fractions import Fraction as F
from itertools import combinations, product
import random
rng=random.Random(73159)
banks,common,far_pairs,mask_lines,thick_checks,macro_pairs=0,0,0,0,0,0
# Physical-line algebra and folded inverse-chart rank masking:
# p,q on separated discrete arcs, slope p+q, intercept polynomial in p-q.
# Threshold removes critical fold; arbitrary far shapes snapped to actual lines.
for M in [24,48,80]:
    M=F(M);N=int(M)
    h=1/M
    for e in [F(0),F(1,100),F(1,20)]:
        rows=[]
        for i,j in product(range(N),repeat=2):
            p=F(i,N);q=1+F(j,N);d=p-q
            rank=4*d**3-d+e
            if abs(rank)<F(1,16):continue
            rows.append((i,j,p+q,d**4-d*d/2+e*d))
        mask_lines+=len(rows)
        shapes=[]
        # Generate a bank by actual masked lines at separated test t.
        for _ in range(26):
            i,j,b,c=rng.choice(rows);t=F(rng.randint(-20,20),10)
            u=b*t+c+F(rng.randint(-1,1),4)*h
            incid={k for k,(_,_,bb,cc) in enumerate(rows) if abs(bb*t+cc-u)<=h/4}
            assert len(incid)>0
            shapes.append((t,u,incid))
        for (t,u,I),(tp,up,J) in combinations(shapes,2):
            # L-infinity distance; uniform slope <=3.
            d=max(abs(t-tp),abs(u-up))
            if d<4*h:continue
            far_pairs+=1
            C=I&J
            if not C:continue
            assert abs(t-tp)>0 and abs(t-tp)>=d/4
            i0,j0,b0,c0=rows[next(iter(C))]
            for k in C:
                i,j,b,c=rows[k]
                assert abs(b-b0)<=4*h/d
                assert abs(c-c0)<=9*h/d
                common+=1
        banks+=1
# Thickening macro guard sets: rank polynomial with moving level/critical
# curves, integer grid Lipschitz bound. Verify blocks hit small sublevel only
# inside declared enlarged threshold, including near diagonal strip.
for N in [30,60,90]:
    a=F(1,N);tau=F(16,N) # a<=tau/C for C=16.
    for e in [F(0),F(1,20),F(-1,20)]:
        def Delta(p,q):
            return (p-q)*(p+q-1)*(p-2*q+e)
        hits=0
        for i,j in product(range(N),repeat=2):
            # Conservative hit control: dense exact sample inside block.
            pts=[(F(i,N)+a*t,F(j,N)+a*s) for t,s in product([F(0),F(1,2),F(1)],repeat=2)]
            bad=any(abs(Delta(p,q))<2*tau or abs(p-q)<a for p,q in pts)
            if not bad:continue
            hits+=1
            # Bound uniform derivatives on [0,1]^2 by <16 per coordinate
            # implies both coordinates moving within a gives ≤2tau; actual
            # sharper sum derivative bound here is <15, enough for 3tau.
            for p,q in pts:
                assert abs(Delta(p,q))<=3*tau or abs(p-q)<=3*a
                thick_checks+=1
        macro_pairs+=hits
print("MATCH",banks,far_pairs,common,mask_lines,thick_checks,macro_pairs)
