"""Exact finite controls for critical-rate.md, standard library only.

Use the interval operations and cubic fixtures from endpoint-transfer-check,
not that script's geometric patch, constants, or tests.  The word tests are
combinatorial checks, not assertions of ellipse realizability of those words.
"""
from fractions import Fraction as Q
from itertools import combinations
from pathlib import Path
from runpy import run_path


def order_three(w):
    for a, b in combinations(set(w), 2):
        v = [i for i in w if i == a or i == b]
        if sum(i != j for i, j in zip(v, v[1:])) >= 4:
            return False
    return True


def words(w=(0,), cap=12):
    yield w
    if len(w) < cap:
        for j in range(min(5, max(w)+2)):
            nxt = w+(j,)
            if j != w[-1] and order_three(nxt):
                yield from words(nxt, cap)


def shared_visits():
    # Check the *same* second-letter visit for every preceding letter.
    count = triples = quads = widest = 0
    for w in words():
        count += 1
        for a, b in combinations(range(1, len(w)), 2):
            common = set(w[:a]) & set(w[a:b]) & set(w[b:])
            if len(common) < 2:
                continue
            triples += 1
            widest = max(widest, len(common))
            visit = sorted(w.index(x) for x in common)
            for p, q in combinations(visit, 2):
                E, F = w[p], w[q]
                r = w.index(E, a, b)
                s = w.index(F, b)
                assert p < q < r < s and (w[p], w[q], w[r], w[s]) == (E,F,E,F)
                # First F follows p and last E precedes s (guard condition).
                assert p < w.index(F) and len(w)-1-w[::-1].index(E) < s
                quads += 1
    assert widest >= 3
    print("compressed normalized order-3 words (<=5 letters, length<=12):", count)
    print("3-piece splits with >=2 common letters:", triples,
          "shared-visit checks:", quads, "max width:", widest)

    # Abstract scalar stress test of (2)-(5), theta=1/8, c=C=1.
    pairs = mutants = 0
    for h in range(2, 15):
        anchor = [3*i for i in range(h)]
        d = [1024*16**i for i in range(h)]
        T = [1]+d[:-1]
        theta = Q(1, 8)
        eta = Q(4,T[-1])
        assert 0 < eta <= Q(1,2)
        post = [[anchor[i]+1, 7*h-i, anchor[i]+d[i]//10] for i in range(h)]
        raw = sorted((x,i) for i in range(h)
                     for x in [anchor[i]] + post[i] + [anchor[i]+d[i]])
        assert len({x for x,_ in raw}) == len(raw) and order_three([i for _,i in raw])
        for i in range(h):
            low = anchor[i]+eta*T[i]/4
            assert low <= post[i][0] < post[i][1] < post[i][2] <= anchor[i]+theta*d[i]
        for i, j in combinations(range(h), 2):
            x1,x2,x3,x4 = post[i][0],post[j][0],post[i][1],post[j][2]
            e = d[i]
            assert x1 < anchor[j] <= x2 < x3 < anchor[i]+d[i] < x4
            assert (1-theta)*d[i] <= e < x4-anchor[j] <= theta*d[j]
            assert T[j] >= e and eta*T[j] <= e
            assert (1-theta)*eta*d[i]/4 <= x2-anchor[j] <= theta*d[i]
            assert d[j] > (1-theta)*d[i]/theta
            pairs += 1
        assert ((1-theta)/theta)**(h-2) <= 4*theta/((1-theta)*eta)
        # Increasing balance 2x forces the last chosen first visit BEFORE the cut.
        mutants += (post[-1][0]-anchor[-1] < 2*eta*T[-1]/4)
    assert mutants == 13
    print("scalar chains widths 2..14, checked pairs:", pairs,
          "2x-balance cut failures:", mutants)


def geometry():
    fixtures = run_path(str(Path(__file__).with_name("endpoint-transfer-check.py")))
    I, M, exp = [fixtures[k] for k in ("I", "M", "exp")]
    cubic, alternation = fixtures["cubic"], fixtures["alternation"]
    lam, w0 = Q(21,25), Q(3,4)
    m = 6-2*lam**2/3
    i = 1 << 20
    t, delta, gamma, L = Q(1,i**8), Q(1,i**4), Q(1,i**12), i**12
    assert m/2 < m-gamma-delta*i**3/4 < m and 3*i**9 < 8*L
    end = min(Q(1,2), lam/(2*m))
    assert -lam + m*end <= -lam/2
    # Grid-free certificate for §5: curvature Bernstein degree i^128.
    # The direct patch fits L=2^240. For the polynomial consequence
    # we need only its actual Lip(g″) bound, not L >= i^128.
    law_error = (3*Q(i**9,8))*end**3/(4*i**64)
    assert 0 < law_error < Q(1,4)
    A1, L0 = 2+2*lam/3, 1+w0*w0
    assert (3-lam)/(3+lam) == w0*w0 and L0 == Q(5,4)**2
    E = 6*w0*w0/(9-lam*lam)
    C0, H = Q(3,4)*Q(5,4)*A1*E, w0*A1*L0**2/2
    ell = C0*delta*t/H
    W = H*t*ell**3
    mu = m-gamma
    gt, pt = -lam*t+mu*t*t/2-delta*t*t/24, -lam+mu*t-delta*t/8
    Ut = exp(-4*t)*((3+pt)/(3-pt))
    At, Zt = exp(2*t-2*gt/3), exp(-2*t-2*gt/3)

    def check(cols, rows, tilt=True):
        w2 = Ut + (E*delta*t/2 if tilt else 0)
        w = w2.sqrt()
        K = At*w2+Zt
        G,J = -K.sqrt()*K/2, w*At*K*K/2
        curves = []
        for beta,c,d in cols:
            assert Q(1,i) <= beta < 1
            u = 1-beta**2
            s = t*(1+u)
            # Exact double primitive of the patch P on the second segment.
            g = gt+pt*t*u+mu*(t*u)**2/2-delta*t*t*(1-beta-u/2)
            gp = pt+mu*t*u-delta*t*(1/(2*beta)-Q(1,2))
            assert t < s <= t*(2-Q(1,i*i)) < Q(1,16)
            assert -lam < pt < gp < 0
            assert m/2 < mu-delta/(4*beta**3) <= mu
            a2, b2 = exp(2*g+2*s), exp(2*g-2*s)
            slope, height = w+H*t*ell**2*c, W*d
            norm = (a2*slope*slope+b2).sqrt()
            curves.append((a2,b2,slope,height,norm))

        ok = bad = 0
        for X,Y in rows:
            x = I(ell*X)
            y = w*x+(G-H*t*ell)*x*x+(J+H*t)*x*x*x+W*Y
            for col,(a2,b2,v,k,norm) in zip(cols,curves):
                z = y-k
                # Full implicit ellipse about (a^2 v/norm,k-b^2/norm).
                res = x*x/a2+z*z/b2+2*(z-v*x)/norm
                gap = cubic(col,X)-Y
                assert gap and (res.hi < 0 or res.lo > 0)
                if (res.hi<0) == (gap>0):
                    ok += 1
                else:
                    bad += 1
                if tilt:
                    # One column is dilated by exp(Δg). In old normalized
                    # units the threshold displacement is |exp(2Δg)-1|.
                    assert max(-res.hi, res.lo) > 4*M*law_error
                    error = -res*norm/(2*W)-gap
                    assert max(-error.lo,error.hi)*(1<<20) < M*abs(gap)
        return ok,bad

    ok, bad = check(*fixtures["copied_table"]())
    assert ok == 2052 and bad == 0
    print("strict patch i=2^20, gamma=2^-240, L=2^240; certified copied signs:", ok)
    signs = mutant = 0
    for p,q in combinations([Q(1,k) for k in (512,64,32,9,5,3,2)] +
                             [Q(3,5),Q(4,5),Q(9,10)], 2):
        cols,rows = alternation(p,q)
        ok,bad = check(cols,rows)
        assert ok == 8 and not bad
        signs += ok
        mutant += check(cols,rows,False)[1]
    assert signs == 360 and mutant > 0
    print("certified alternating signs:", signs,
          "omitting the tilt changes:", mutant)
    print("all intended relative gap errors < 2^-20")
    print("all 2412 signs robust to Bernstein replacement (variance bound)")


if __name__ == "__main__":
    assert __debug__
    shared_visits()
    geometry()
