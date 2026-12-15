"""Exact finite controls for the two-scale argument; Python 3, assertions enabled."""
from fractions import Fraction as Q
from itertools import combinations, product
from math import isqrt


def alternating_runs(word):
    # Collapse the two private letters, ignoring shared positions.
    private = [c for c in word if c != 2]
    return 1 + sum(a != b for a, b in zip(private, private[1:]))


def color(x, l, r):
    # theta=1/5; middle bins of width 1/10
    assert l <= x <= r and l < r
    s, d = 10*(x-l), r-l
    if s <= 2*d:
        return 0
    if s >= 8*d:
        return 9
    return s//d


def anchors():
    # Every no-five private ABAB with <=1 extra shared entry and <=12 rows.
    # Rows in neither trace can be dropped; arbitrary spacings are allowed.
    cases = left = right = middle = unguarded = 0
    for n in range(4, 13):
        for shared in [None] + list(range(n)):
            length = n - (shared is not None)
            for a, b, c in combinations(range(1, length), 3):
                w = [0]*a + [1]*(b-a) + [0]*(c-b) + [1]*(length-c)
                if shared is not None:
                    w.insert(shared, 2)
                assert alternating_runs(w) == 4
                real = [[i for i, h in enumerate(w) if h != 1-j] for j in (0, 1)]
                for t in ([0, 1, 2] if shared is None else [2]):
                    if min(map(len, real)) < 2*t+2:
                        continue
                    l = [s[t] for s in real]
                    r = [s[-t-1] for s in real]
                    blocks = [[] for _ in range(4)]
                    k = 0
                    for i, h in enumerate(w):
                        if h == 2:
                            continue
                        if h != k % 2:
                            k += 1
                        if l[h] <= i <= r[h]:
                            blocks[k].append(i)
                    for x1, x2, x3, x4 in product(*blocks):
                        assert x1 < l[1] <= x2 < x3 <= r[0] < x4
                        assert 1 in w[x1+1:l[1]+1]
                        assert 0 in w[r[0]:x4]
                        if shared is not None:
                            unguarded += real[1][0] <= x1 or real[0][-1] >= x4
                        for z in [list(range(n)), [4**i for i in range(n)],
                                  [-4**(n-i) for i in range(n)],
                                  [i**3 + 2*i for i in range(n)]]:
                            cases += 1
                            colors = [color(z[i], z[l[w[i]]], z[r[w[i]]])
                                      for i in (x1,x2,x3,x4)]
                            if len(set(colors)) != 1:
                                continue
                            span = z[r[0]]-z[l[1]]
                            if colors[0] == 0:
                                left += 1
                                width = z[x3]-z[l[0]]
                            elif colors[0] == 9:
                                right += 1
                                width = z[r[1]]-z[x2]
                            else:
                                middle += 1
                                continue
                            assert span >= 4*width > 0
    assert min(left, right, unguarded) and not middle
    print("guarded or singleton quadruples", cases, "first/last/middle",
          left, right, middle, "unguarded anchor failures", unguarded)


def transitions():
    def changes(w):
        return sum(i != j for i, j in zip(w, w[1:]))

    cases = 0
    max_lost = 0
    for n in range(1, 9):
        for w in product(range(3), repeat=n):
            # Remove a contiguous true interval, hence a constant-label
            # segment in the singleton subword. Deletions can be iterated.
            k = changes(w)
            for i in range(n):
                for j in range(i, n):
                    if w[i] != w[j]:
                        break
                    lost = k - changes(w[:i]+w[j+1:])
                    assert 0 <= lost <= 2
                    max_lost = max(max_lost, lost)
                    cases += 1
    assert max_lost == 2
    print("singleton deletions", cases, "max transitions lost", max_lost)


def budgets():
    # Dyadic exponents evaluated symbolically, not by comparing rounded powers.
    cases = sharp = 0
    for p, m, i, j, k, l in product([1,2], range(3,13),
                                     *([range(1,9)]*4)):
        if i > j or k > l:
            continue
        a, beta = Q(i,j), Q(k,l)
        d = 2+p
        power = m-d+a
        yes = m >= d and beta*power >= p
        # rho=t^q gives norm exponents q-power and p-beta*q.
        q = (max(0,power) + p/beta)/2
        assert yes != (q > power and p > beta*q)
        if beta*power == p:
            sharp += 1
            assert yes
        cases += 1
    print("power budgets", cases, "sharp equalities", sharp)


def transfer():
    # Deliberately non-power choice: omega=sqrt(t), m=4 or 6,
    # Omega(x)=x^beta log2(1/x), beta=2/3 or 4/5.
    # W=t^((2p+1)/2), t=2^-2j, rho=W/j. Norm budgets tend to 0
    # as j^-1 and O(j^(beta-1)), despite equality of pure powers.
    polys = [(-1,3,-2,0), (-2,7,-7,2), (-3,9,-6,-1),
             (-4,20,-32,16), (-5,13,-8,1)]
    rows = [(Q(100+i,100), Q((41*i % 35)-16,11)) for i in range(1,100)]
    assert len(set(x for x, y in rows)) == len(rows)
    for p in [1, 2]:
        pos = neg = 0
        used = set()
        for j in [23, 37, 61]:
            t = Q(1,2**(2*j))
            W = Q(1,2**((2*p+1)*j))
            rho = W/j
            assert W**2 == t**(2*p+1) and rho/W == Q(1,j)
            # log2(1/rho) >= (2p+1)*j. Raise lower bound to the
            # denominator power of beta to keep everything rational.
            lower = rho**(2*p)*((2*p+1)*j)**(2*p+1)
            assert lower == t**(p*(2*p+1))*(2*p+1)**(2*p+1)*j
            if p == 1:
                den = 2**(8*j)
                w0 = Q(isqrt(2*den*den),den)-1
                w = w0+2*w0*t
            else:
                w = t/2
            X, Y = 2*w/(1+w*w), (1-w*w)/(1+w*w)
            assert X*X+Y*Y == 1
            v, K = -X/Y, -1/Y**3
            H = rho*t**(p-1)
            ell = t/2**25
            for a,b,c,d in polys:
                # Rational chart with exp(4s)=1+4rho*z, so s=rho*z+O(rho²).
                Z = 1 + 4*rho*Q(-a,4 if p == 1 else 2)
                assert Z not in used
                used.add(Z)
                V, J = v+H*ell**2*c, K+2*H*ell*b
                Bcube = J**2/(1+Z*V*V)**3
                B0cube = (2/(1+Z))**3 if p == 1 else 1
                assert abs(Bcube/B0cube-1) < 500*rho*t**p
                # Signed ellipse score in offsets from prescribed jet.
                scale = 1/Z
                rise = -(scale+V*V)/J
                assert rise > 0
                for x,y in rows:
                    gap = y-(((a*x+b)*x+c)*x+d)
                    assert gap
                    dx = ell*x
                    sq = 1-(X+dx)**2
                    den = 2**(24*j+200)
                    lo = Q(isqrt(sq.numerator*den**2//sq.denominator),den)
                    hi = lo+Q(1,den)
                    assert lo**2 <= sq < hi**2
                    for bound in [lo,hi]:
                        dy = bound-Y+H*ell**3*(y-d)
                        assert dy+rise > 0  # score increasing throughout
                        score = scale*dx**2+dy**2+2*rise*(dy-V*dx)
                        assert gap*score > 0
                    neg += gap < 0
                    pos += gap > 0
        assert min(neg,pos) and neg+pos == 3*len(rows)*len(polys)
        print("nonpower chart", p, "three scales, 99 distinct x per scale;",
              "strict inside/outside", neg, pos)


if __name__ == '__main__':
    anchors()
    transitions()
    budgets()
    transfer()
