"""Exact component checks for one-projection nets. Run with assertions on."""
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def pools():
    # Sweep with ties, repeated positions, increasing powers and clipped charts.
    rng = Random(516511)
    checks = leakage = 0
    for m in (1, 2, 5, 19):
        rows = sorted(((rng.randrange(m), rng.randrange(101))
                       for _ in range(288)), key=lambda p: -p[1])
        for k in (1, 2, 3, 8, 16, 64, 128):
            n, length = len(rows), 2*m*k
            union = {}
            for s in range(0, n, length):
                a = set(range(s, min(n, s+length)))
                for x in range(m):
                    rem = [i for i in range(s+length, n) if rows[i][0] == x]
                    a.update(rem[:2*k])
                assert len(a) <= 4*m*k
                union[s] = a
            assert sum(map(len,union.values())) <= 2*n
            for _ in range(500):
                l, r = sorted(rng.choices(range(m), k=2))
                u, v = sorted(rng.choices(range(101), k=2))
                d = rng.randint(1,4)
                trace = {i for i,(x,y) in enumerate(rows) if
                         l<=x<=r and u<=y<=v and x**d < y**2 + 1}
                if k <= len(trace) < 2*k:
                    j = next(i for i,(_,y) in enumerate(rows) if y<=v)
                    s = j//length*length
                    assert trace <= union[s]
                    leakage += int(max(trace)>=s+length)
                    checks += 1
    assert leakage
    print("sweep: charts",checks,"needing a lookahead",leakage)


def distortion():
    # p and q may have flat endpoints; y-span and offset need not be bounded.
    checks = slabs = 0
    xs = [Q(i,32) for i in [0, 1, 4, 8, 11, 16, 20, 23, 28, 31, 32]]
    for d in range(1,6):
        c = Q(1,2*(d+1)*d**d)
        C = (d+1)*d**(d+1)
        lam = c/(4*C*32**d)
        eta = c/(8*C*2**d)
        for q, pp in product((lambda z:z**d, lambda z:1-(1-z)**d), repeat=2):
            for x,y in combinations(xs,2):
                assert q(y)-q(x) >= c*(y-x)**d
                checks += 1
            assert pp(1-2*eta) > q(Q(1,2))
            for W in (Q(1,2**777), Q(1), Q(2**811)):
                off = Q(-3,11)
                p = lambda z: pp((z-off)/W)
                for h in range(33):
                    a = off + W*h/32
                    b = min(off+W,a+W*lam)
                    assert 0 <= p(b)-p(a) <= C*lam
                    ys = [a,(a+b)/2,b]
                    actual = {(x,y) for x in xs for y in ys if q(x)<p(y)}
                    if not actual:
                        continue
                    last = max(x for x,_ in actual)
                    horizontal = {(x,y) for x in xs for y in ys if x<last}
                    vertical = {(last,y) for y in ys if q(last)<p(y)}
                    assert horizontal | vertical == actual
                    slabs += 1
    print("distortion: gap tests",checks,"two-rectangle slabs",slabs)


def paths():
    # A height-1201 comb on 82 leaves. Count available positions, not
    # the weight of their full ancestor cells, which would be too large.
    ys = [0]+[2**e for e in range(0,1201,15)]
    paths = {}
    prev = {}
    for j in range(1201,-1,-1):
        cells = {}
        for i,y in enumerate(ys):
            cells.setdefault(y>>j,[]).append(i)
        heavy = {}
        for k,inds in cells.items():
            h = k//2
            if h not in heavy or len(inds)>len(cells[heavy[h]]):
                heavy[h] = k
        nxt = {}
        for k,inds in cells.items():
            z = prev[k//2] if k//2 in prev and k==heavy[k//2] else len(paths)
            paths.setdefault(z,[]).append((j,inds))
            nxt[k]=z
        prev=nxt
    visits = [0]*len(ys)
    charged = [0]*len(ys)
    naive = [0]*len(ys)
    for path in paths.values():
        Y = ys[path[-1][1][0]]
        for i in path[0][1]:
            visits[i] += 1
        for j,inds in path:
            local = set()
            for i in inds:
                h = 2**j
                z = abs(ys[i]-Y)
                assert z<h
                naive[i] += 1
                if z*(2**41)>h:
                    local.add(i)
                    charged[i]+=1
    assert max(visits)<=len(ys).bit_length()
    assert all(v<=41*k for k,v in zip(visits,charged))
    assert max(naive)>10*max(charged)
    print("comb: max path visits",max(visits),"max raw/charged",
          max(naive),max(charged))


def transfer():
    # Rebuild both-even grid of the adjacent tangent-window note and
    # translate three copies vertically before converting to balls.
    d=2
    n=2**d
    G=[192*3**j for j in range(d+1)]
    B=[0]
    xs=[Q(0)]
    for l in range(1,n):
        h=(l&-l).bit_length()-1
        xs.append(xs[-1]+Q(2)**(-G[d-h]//3))
        B.append(B[-1]+G[h])
    labels=[]
    for j in range(d+1):
        m=2**j
        k=n//m
        for u,w in product(range(0,n,2*k),range(0,n,2*m)):
            C=B[w+m-1]-B[w]
            H=3*G[j]//4
            X=xs[u]-Q(2)**(-(H+C)//2-3)
            y=Q(2)**(B[w]-H)
            labels.append((X,y,u,w,k,m))
    assert len(labels)==(3+d)*n//4
    delta=Q(2)**(-5*G[d])
    shift=2**(B[-1]+3)
    good=total=bad=0
    for g,s,t in product(range(3),range(n),range(n)):
        a=xs[s]
        v=2**B[t]
        h=g*shift+v
        # p(y) = 1 - ((y-h)/v)^2
        c=1-1/(delta*v)**2
        b=h/(delta*v*v)
        r2=1-Q(h*h,v*v)+b*b+c*c
        for g2,(x,y,u,w,k,m) in product(range(3),labels):
            yy=g2*shift+y
            Y=delta*yy
            score=(x-a)**2+((yy-h)/v)**2-1
            expected=(g==g2 and u<=s<u+k and w<=t<w+m)
            assert score and (score<0)==expected
            # Actual 3D squared-distance test, not a call to the planar code.
            ball=(x-a)**2+(Y-b)**2+(Y*Y/2-c)**2-r2
            assert ball and (ball<0)==expected
            assert not expected or r2>0
            # Negative control: skipping the small vertical scaling.
            bad += int((score+yy**4/4<0)!=expected)
            total+=1
            good+=expected
    assert bad
    print("three copies: 3D tests",total,"hits",good,"unit-scale failures",bad)


if __name__=="__main__":
    assert __debug__
    pools()
    distortion()
    paths()
    transfer()
