"""Exact finite checks. No transcendental values are rounded into incidence tests."""
from fractions import Fraction as Q
from itertools import combinations, product

BASE = [(0,100),(20,98),(36,93),(51,86),(60,80),(72,69),(80,60),(90,44),(96,28)]


def cross(a, b):
    return a[0]*b[1] - a[1]*b[0]


def sub(a, b):
    return (a[0]-b[0], a[1]-b[1])


def strict_mask(points, a, b, c, d, e):
    """b(x²+cx)+a(y²+dy)+e < 0; q=a/b."""
    assert a > 0 and b > 0 and b*c*c+a*d*d > 4*e
    vals = [b*(x*x+c*x)+a*(y*y+d*y)+e for x, y in points]
    assert all(vals)
    return sum((v<0) << i for i, v in enumerate(vals))


def table():
    n = len(BASE)
    masks = {}
    for a, b in [(1,1),(1,1000),(1000,1),(1,2),(2,1),(3,4),(4,3),(9,10),(10,9)]:
        for c, d in product(range(-200,201,10),repeat=2):
            vals = [b*(x*x+c*x)+a*(y*y+d*y) for x, y in BASE]
            # Take an entire tie group or none, and place the cutoff a half-step above it.
            m = 0
            for i in sorted(range(n), key=vals.__getitem__):
                m |= 1 << i
                if not any(vals[j] == vals[i] and not (m>>j & 1) for j in range(n)):
                    masks.setdefault(m,(2*a,2*b,c,d,-2*vals[i]-1))
    for m, args in masks.items():
        assert m == strict_mask(BASE,*args)
    return masks


def compressed(seq):
    out = []
    for v in seq:
        if not out or v != out[-1]:
            out.append(v)
    return out


def exclusive(A, B, n):
    return [(i, (A>>i)&1) for i in range(n) if (A^B)>>i & 1]


def quadruple(p, qa, qb):
    # e=13, f=24. Recover both crossing parameters independently of ellipse data.
    a, b, c, d = p
    e, f, h = sub(c,a), sub(d,b), sub(b,a)
    u, v = Q(cross(h,f),cross(e,f)), Q(cross(h,e),cross(e,f))
    assert 0<u<1 and 0<v<1
    assert all(a[j]+u*e[j] == b[j]+v*f[j] for j in (0,1))
    def D(q):
        return u*(1-u)*(e[0]**2+q*e[1]**2)-v*(1-v)*(f[0]**2+q*f[1]**2)
    assert D(qa) < 0 < D(qb)
    return (qa-qb) * (Q(e[1],e[0])**2-Q(f[1],f[0])**2) < 0


def audit_pairs(points, masks):
    n, pairs, ab = len(points), 0, 0
    direction = set()
    for A,B in combinations(masks,2):
        st = exclusive(A,B,n)
        assert len(compressed(t for _,t in st)) <= 4
        pairs += 1
        for word in combinations(st,4):
            if any(a[1]==b[1] for a,b in zip(word,word[1:])):
                continue
            m1,m2=(A,B) if word[0][1] else (B,A)
            qa,qb=masks[m1],masks[m2]
            assert quadruple([points[i] for i,_ in word],qa,qb)
            direction.add(qa<qb)
            ab += 1
    assert ab and len(direction)==1
    return pairs, ab


def chains():
    m = table()
    n = len(BASE)
    all_checks = [0,0]
    for sx,sy in product((1,-1),repeat=2):
        P = sorted((sx*x,sy*y) for x,y in BASE)
        assert len(set(cross(sub(q,p),sub(r,q))>0 for p,q,r in combinations(P,3)))==1
        masks = {}
        for mask,(a,b,c,d,e) in m.items():
            new = strict_mask(P,a,b,sx*c,sy*d,e)
            assert new == (mask if sx==1 else int(format(mask,'09b')[::-1],2))
            masks[new] = Q(a,b)
        for i,v in enumerate(audit_pairs(P,masks)):
            all_checks[i] += v
    print('four monotone hull orientations: traces/chain, pairs, ABAB quadruples =',
          len(m),*all_checks)
    # Flat edges and ties: every pair of nonempty intervals has at most two runs.
    ints = [(1<<b)-(1<<a) for a,b in combinations(range(n+1),2)]
    for A,B in combinations(ints,2):
        assert len(compressed(t for _,t in exclusive(A,B,n))) <= 2
    return sorted(m)


def negatives():
    # One cyclic convex boundary without quadrant splitting.
    P = [(4,3),(0,5),(-5,0),(0,-5),(4,-3)]
    assert all(x*x+y*y==25 for x,y in P)
    A,B = strict_mask(P,81,16,0,0,-81*16),strict_mask(P,9,81,0,0,-9*81)
    assert (A,B) == (21,10)
    # Antitone but nonconvex graph; even two disks can alternate.
    P = [(4*i,-4*i+(-1)**i) for i in range(5)]
    assert all(x<u and y>v for (x,y),(u,v) in zip(P,P[1:]))
    A,B = strict_mask(P,1,1,-2000,-2000,0),strict_mask(P,1,1,2000,2000,0)
    assert (A,B) == (21,10)
    print('negative controls: unsplit circle and nonconvex antitone graph both realize ABABA')


def shallow(masks):
    n = len(BASE)
    tests, switches, forced = 0,0,0
    for start in range(0,len(masks),3):
        # Include a repeated label at the end.
        sample = [masks[(start+13*i)%len(masks)] for i in range(7)]
        sample.append(sample[0])
        m = len(sample)
        rows = [sum(((v>>i)&1)<<j for j,v in enumerate(sample)) for i in range(n)]
        for k in range(1,m+1):
            patterns = list(dict.fromkeys(p for p in rows if p.bit_count()==k))
            if len(patterns)<2:
                continue
            wanted = []
            for a,b in zip(patterns,patterns[1:]):
                x,y=a&~b,b&~a
                wanted.append((a|b,(x&-x)|(y&-y)))
            totals = [0]*len(wanted)
            for S in range(1<<m):
                w=compressed(p&S for p in patterns if (p&S).bit_count()==1)
                for a,b in combinations(set(w),2):
                    assert len(compressed(t for t in w if t in (a,b)))<=4
                hits = [S&u==v for u,v in wanted]
                for i,h in enumerate(hits):
                    totals[i]+=h
                assert sum(hits) <= max(0,len(w)-1)
                switches += max(0,len(w)-1)
                forced += sum(hits)
                tests += 1
            assert totals == [1<<(m-u.bit_count()) for u,_ in wanted]
    assert forced > 0
    print('equal-depth sublists × label subsets, switches, forced switches =',tests,switches,forced)


def evaluate(c,x):
    return sum(a*x**i for i,a in enumerate(c))


def poly(roots):
    c = [Q(1)]
    for u in roots:
        c = [a-u*b for a,b in zip([0]+c,c+[0])]
    return c+[Q(0)]*(4-len(c))


def chart():
    x = [1+Q(i,10) for i in range(1,10)]
    mids = [(a+b)/2 for a,b in zip(x,x[1:])]
    delta = Q(1,1<<24)
    t,r = Q(1,1<<26),Q(1,1<<170)
    signs = sites = sides = 0
    for side in (1,-1):
        y=[20+side*2*u**3 for u in x]
        # Phase span on t0*I at t0=2^(-2^32), using ln 2>1/2, pi<4.
        for u in x:
            a,b=u-delta,u+delta
            assert 1<a<b<2 and (b-a)/b*((1<<32)-2)>8
        for off in (-1,0,1):
            points = []
            for i,u in enumerate(x):
                s = t*(u+off*delta)
                X,Y=(1+2*s-s*s)/(1+s*s),(1-2*s-s*s)/(1+s*s)
                assert X*X+Y*Y==2 and X-Y-X*X+1==8*s**3/(1+s*s)**2
                points.append((X,Y+r*t**3*y[i]))
                assert sum(z*z for z in points[-1])>2
                sites += 1
            assert all(p[0]<q[0] and p[1]>q[1] for p,q in zip(points,points[1:]))
            assert all(cross(sub(q,p),sub(z,q))<0 for p,q,z in combinations(points,3))
            # Every sign word with <=3 changes, with common strictly signed cubic lead.
            got=set()
            for j in range(4):
                for roots in combinations(mids,j):
                    d0,d1,d2,d3=poly(roots)
                    for sig in (1,-1):
                        c0,c1,c2,c3=20+sig*d0,sig*d1,sig*d2,2*side+sig*d3
                        A=1+r*c3/4
                        assert (A-1)*side>0 and A>0
                        assert -2-2*r*(t**3*c0+t*c2/2+c3/8)<0
                        mask=0
                        for i,(z,w) in enumerate(points):
                            xx=x[i]+off*delta
                            H=t**3*c0+t*t*c1*(z-w)/4+t*c2*(2-z-w)/4+c3*(z-w-z*z+1)/8
                            T=z*z+w*w-2-2*r*H
                            D=1+(t*xx)**2
                            Y=(1-2*t*xx-(t*xx)**2)/D
                            Z=Y*y[i]+r*t**3*y[i]**2/2-c0-(c1*xx+c2*xx**2)/D-c3*xx**3/D**2
                            Z-=r*y[i]*(-t*t*c1/4-t*c2/4-c3/8)
                            assert T==2*r*t**3*Z
                            nominal=y[i]-evaluate([c0,c1,c2,c3],x[i])
                            assert T*nominal>0
                            mask |= (T<0)<<i
                            signs += 1
                        got.add(mask)
                        sides += 1
            assert len(got)==186
    print('rational chart: surrogate sites, ellipse columns, signed exact tests =',sites,sides,signs)
    print('chart realizes 186 words per perturbation on each prescribed ratio side')


if __name__ == '__main__':
    assert __debug__
    labels = chains()
    negatives()
    shallow(labels)
    chart()
