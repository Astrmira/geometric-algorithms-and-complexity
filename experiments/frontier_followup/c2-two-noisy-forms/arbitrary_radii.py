"""Dyadic enclosures; endpoint signs never use floating point."""
from fractions import Fraction as Q
from math import isqrt


def binary(i, d):
    return [(i >> (d-j)) & 1 for j in range(1, d+1)]


def enclose(x, H):
    v = x.numerator*H // x.denominator
    return v, v+1


def radical(x, H):
    assert x > 0
    v = isqrt((x.numerator*H*H)//x.denominator)
    return v, v+1


def squared_distance(X, C):
    lo = hi = 0
    for (l, r), (a, b) in zip(X, C):
        v, w = l-b, r-a
        hi += max(abs(v), abs(w))**2
        if v*w > 0:
            lo += min(abs(v), abs(w))**2
    return lo, hi  # units H^(-2)


def lift(d, e, extra):
    n, T = 2**d, 8**d
    assert len(extra) == n and extra[-1] == 0
    assert all(extra[i]-extra[i+1] >= 4 for i in range(n-1))
    # The lift only needs the offset and gap bounds, not a large
    # packing when the lacunary sequence is given explicitly.
    D, A = Q(1, 2**7), Q(1, 2**11)
    sig = D/2**(32*T)
    u = [A/2**(64*T+p) for p in extra]
    r0 = Q(3, 2)
    r = [r0-e*p for p in u]
    eta = D*D*u[0]/2**(100*T)
    H = 2**(eta.denominator.bit_length()+12)
    assert (r0*H).denominator == 1
    assert all(1 <= t <= 2 and (t*H).denominator == 1 for t in r)
    B = [2**(18*sum(b*8**(d-k-1) for k, b in enumerate(binary(t, d)))) for t in range(n)]
    S = [Q(1, 2**(4*8**k)) for k in range(d+1)]
    a = [1+2*sum(b*S[k+1] for k, b in enumerate(binary(s, d))) for s in range(n)]
    C = 4*max(B)**2
    W = [Q(C, b*b) for b in B]
    lam = [u[t]/(r0*(W[t]+e)) for t in range(n)]
    q = [W[t]*lam[t] for t in range(n)]
    assert all(q[i+1] >= 4*q[i] for i in range(n-1))
    centers = {}
    anchor = int(r0*H)
    origin = [(0, 0)]*3
    north = [(0, 0), (0, 0), (anchor, anchor)]
    for s in range(n):
        for t in range(n):
            xx, yy = sig*lam[t]*a[s], -q[t]/2
            lo, hi = radical(r[t]**2-xx**2-yy**2+sig**2*lam[t]*a[s]**2, H)
            c = (enclose(xx, H), enclose(yy, H), (anchor-hi, anchor-lo))
            assert squared_distance(c, origin)[1] < (int(A*H)//2)**2
            centers[s, t] = c
    total = covered = prior_gate = 0
    for i in range(d+1):
        j = d-i
        for x0 in range(0, n, 2**(i+1)):
            for w in range(0, n, 2**(j+1)):
                X, Y0 = a[x0]-S[j]**3/4, B[w]*S[j]**2
                Y, g = Y0**2/C, q[w]/2
                U = -e*X*X-Y
                xx, yy = sig*X, sig**2*U
                Z = radical(r0*r0-xx**2-yy**2+sig**2*g*Y, H)
                point = (enclose(xx, H), enclose(yy, H), Z)
                assert squared_distance(point, north)[1] < (int(D*H)//2)**2
                for (s, t), c in centers.items():
                    hit = x0 <= s < x0+2**i and w <= t < w+2**j
                    lo, hi = squared_distance(point, c)
                    if hit:
                        assert hi <= int((r[t]-eta)*H)**2
                    else:
                        assert lo >= int((r[t]+eta)*H)**2
                    total += 1
                    covered += hit
                    prior_gate += (t < w)
    assert total == (d+3)*n**3//4 and covered == (d+3)*n*n//4
    print("depth", d, "sign", e, "ratio bits", extra[0],
          "certified", total, "hits", covered, "early misses", prior_gate)


def extract(X):
    # Check the selection on uneven integer grids, halting at 1 point.
    record = []
    while len(X) > 1:
        a, b = X[0], X[-1]
        low = [x for x in X if 2*x <= a+b]
        high = [x for x in X if 2*x > a+b]
        if len(low) >= len(high):
            X, reject = low, b
        else:
            X, reject = high, a
        record.append((b-a, reject))
    pivot = X[0]
    for span, pt in record:
        assert span <= 2*abs(pt-pivot) <= 2*span
    for (_, x), (_, y) in zip(record, record[5:]):
        assert abs(x-pivot) >= 16*abs(y-pivot)
    return len(record)


if __name__ == "__main__":
    for sign in (-1, 1):
        lift(1, sign, [4, 0])
        lift(2, sign, [1105, 44, 4, 0])
        lift(3, sign, [1064, 1000, 512, 127, 63, 11, 4, 0])
    print("bisection steps:",
          [extract(sorted(X)) for X in (range(4096), [2**j for j in range(128)],
                                          [-2**j for j in range(128)],
                                          [j**7 for j in range(4096)])])
