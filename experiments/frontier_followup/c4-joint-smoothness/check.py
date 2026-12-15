"""Finite independent controls. No floating-point sign decisions."""
from fractions import Fraction as F
from itertools import product
from math import isqrt
import sympy as S


def identities():
    v, A, B, L = S.symbols("v A B L", positive=True)
    lv = A*v*v+B
    k = -lv**S.Rational(3, 2)
    j = S.simplify(S.diff(k, v)*k)
    assert S.simplify(j-3*v*A*lv**2) == 0
    z = -3*A*L**S.Rational(7, 2)-12*v**2*A**2*L**S.Rational(5, 2)
    assert S.simplify(S.diff(j, v)*k-z.subs(L, lv)) == 0
    assert (-S.diff(z, A)).is_positive
    t, s, u = S.symbols("t s u", positive=True)
    f = 3*v*(1+v*v)**2*(S.exp(4*s)-1)/(1+S.exp(4*s)*v*v)
    h = S.simplify(S.diff(f, s).subs(s, 0))
    assert h.subs(v, -1) == -24
    assert S.limit(h.subs(v, -t/S.sqrt(1-t*t))/t, t, 0) == -12
    # Scale correction is O(s) per unit displacement of squared slope.
    ratio = (1+u)/(1+S.exp(4*s)*u)
    assert S.simplify(S.diff(S.log(ratio), u).subs(s, 0)) == 0
    print("symbolic: graph jets 2/3/4, injective fourth, slopes -24 and -12")


def signs():
    # Use *rational nearby* parameters rather than evaluate at exp(4s).
    # z = exp(4s) = 1+4 rho A*, so s=rho A*+O(rho^2).
    # Pythagorean chart: X=2w/(1+w²), f0(X)=(1-w²)/(1+w²).
    # The displacement is asymptotic to t, enough for these finite controls.
    polys = [(-1, 3, -2, 0), (-2, 7, -7, 2), (-3, 9, -6, -1),
             (-4, 20, -32, 16), (-5, 13, -8, 1)]
    rows = [(F(20+i, 20), F(j, 7)) for i in range(1, 20)
            for j in range(-12, 18)]
    total = 0
    for p in [1, 2]:
        neg = pos = 0
        early_flips = 0
        for depth in (12, 32, 40, 56):
            t = F(1, 2**depth)
            rho = t**(1 if p == 1 else 3)
            if p == 1:
                # w0=sqrt(2)-1; derivative of 2w/(1+w²) there = (1+sqrt(2))/2.
                base = 2**(3*depth)
                w0 = F(isqrt(2*base*base), base)-1
                w = w0+2*w0*t
            else:
                w = t/2
            X, Y = 2*w/(1+w*w), (1-w*w)/(1+w*w)
            assert X*X+Y*Y == 1
            v, K = -X/Y, -1/Y**3
            H = rho*t**(p-1)
            ell = t/(2**25)
            for a, b, c, d in polys:
                z = 1+4*rho*F(-a, 4 if p == 1 else 2)
                V, J = v+H*ell**2*c, K+2*H*ell*b
                Q = 1/z
                Bcube = J**2/(1+z*V*V)**3
                B0cube = (2/(1+z))**3 if p == 1 else F(1)
                assert abs(Bcube/B0cube-1) < 500*rho*t**p
                rise = -(Q+V*V)/J
                assert rise > 0
                # Local offsets xi,eta from the desired tangent point.
                # Test Q xi² + eta² + 2 rise (eta - V xi) < 0.
                for x, y in rows:
                    gap = y-(((a*x+b)*x+c)*x+d)
                    if not gap:
                        continue
                    xi = ell*x
                    # Bound sqrt(1-(X+xi)^2) by dyadic floor/ceiling.
                    sq = 1-(X+xi)**2
                    den = 2**(12*depth+176)
                    lo = F(isqrt((sq.numerator*den**2)//sq.denominator), den)
                    hi = lo+F(1, den)
                    assert lo**2 <= sq < hi**2
                    products = []
                    for bound in (lo, hi):
                        eta = (bound-Y)+H*ell**3*(y-d)
                        assert eta+rise > 0  # polynomial increases with eta
                        score = Q*xi*xi+eta*eta+2*rise*(eta-V*xi)
                        products.append(gap*score)
                    if depth == 12:
                        early_flips += max(products) < 0
                        continue
                    assert min(products) > 0, (p, depth, x, y, a)
                    neg += gap < 0
                    pos += gap > 0
                    total += 1
        if p == 1:
            assert early_flips > 0
        print('chart', p, 'coarse t=2^-12 confirmed flips', early_flips)
        assert min(neg, pos) > 0
        print("chart", p, "strict in/out", neg, pos)
    print("strict conic tests with dyadic enclosure", total)


def budgets():
    n = sharp = 0
    for p, m, num, den in product((1, 2), range(3, 30), range(1, 13), range(1, 13)):
        if num > den:
            continue
        beta = F(num, den)
        d = 2+p
        upper = beta*(m-d) >= p
        # Midpoint exponent q in the lower construction.
        q = (max(0,m-d)+p/beta)/2
        feasible = q > 0 and q+d-m > 0 and p-beta*q > 0
        assert upper != feasible
        n += 1
        sharp += beta*(m-d) == p
    print("regularity budgets", n, "exact equalities", sharp)


def word_check():
    # All compressed words on three base labels through length 9,
    # each label has two consecutive pieces. Check the block argument.
    def alternating(word, a, b, limit):
        last = None
        count = 0
        for x in word:
            if x == a or x == b:
                if x != last:
                    count += 1
                    last = x
        return count >= limit

    def go(word, bases, colors):
        nonlocal n, longest
        if word:
            n += 1
            longest = max(longest, len(word))
            start, blocks = 0, 1
            for i, a in enumerate(word):
                if a in word[start:i]:
                    b = word[i-1]
                    assert b != a
                    assert b not in word[:start] or b not in word[i:]
                    start = i
                    blocks += 1
            assert blocks <= 2*len(set(word))+1
            for proj in colors:
                if not proj:
                    continue
                length = 1+sum(a != b for a,b in zip(proj, proj[1:]))
                assert length <= 2*len(set(proj))-1
                assert len(proj)-length <= blocks-1
        if len(word) == 9:
            return
        for a in range(6):
            b, c = divmod(a, 2)
            if word and word[-1] == a:
                continue
            if c == 0 and a+1 in word:
                continue
            nxt = bases+(b,)
            proj = colors[c]+(b,)
            if any(alternating(nxt, b, i, 5) or alternating(proj, b, i, 4)
                   for i in range(3) if i != b):
                continue
            cc = list(colors)
            cc[c] = proj
            go(word+(a,), nxt, cc)

    n = longest = 0
    go((), (), [(), ()])
    print("decorated word checks", n, "maximum tested length", longest)


if __name__ == "__main__":
    identities()
    signs()
    budgets()
    word_check()
