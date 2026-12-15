"""Exact sign checks for scroll.md. No third-party modules required."""
from fractions import Fraction as Q
from itertools import product


def pair(h, b, c, d):
    return (1+c)*h+d*b, d*h+(1-c)*b


def sign(x):
    return (x > 0) - (x < 0)


def radical_sign(x, y, r2):
    """Sign(x + y sqrt(r2)), r2 positive rational."""
    assert r2 > 0
    if x*y >= 0:
        return sign(x+y)
    return sign(x)*sign(x*x-r2*y*y)


def ellipse():
    sigma = Q(1, 65536)
    count = hits = 0
    for u, v in product(range(-4,5), repeat=2):
        b, d = sigma*(u+v), sigma*(u-v)
        h = -d*b
        q = b*b+d*d+h*h
        H, B, C, D = x = tuple(a/(1+q) for a in (2*h, 2*b, 1-q, 2*d))
        F, G = pair(*x)
        assert sum(a*a for a in x) == 1
        assert F == 0 and G == 4*b**3*(1+d*d)/(1+q)**2
        assert abs(G) < 4096*sigma**3
        for A,E,I,J in product((2,4,8), (1,2), (-3,4), (-5,2)):
            K = Q(-9,2)
            P = A*u*u+E*v*v+I*u+J*v+K
            lam, mu = Q(A+E,4), Q(E-A,2)
            m, n = sigma*(I+J)/2, sigma*(I-J)/2
            score = (lam*(1-C)+mu*H+m*B+n*D+sigma*sigma*K*(1+C))/2
            assert (lam-mu+sigma*sigma*K)/2 > 0
            assert score == (sigma*sigma*P+lam*h*h)/(1+q)
            assert sign(P) == sign(score) != 0 and abs(score) >= sigma**2/4
            count += 1
            hits += score < 0
    print(f"ellipses on F=0: {count} spherical signs, {hits} hits, common pole excluded")


def scroll():
    sigma = Q(1,65536)
    count = hits = cubic = 0
    for T,Y in product(range(-6,7), repeat=2):
        t, y = Q(T,2), Q(Y,3)
        h, b, c, d = tuple(a/(1+t*t) for a in (-t*y, y, 1-t*t, 2*t))
        assert c*c+d*d == 1 and pair(h,b,c,d) == (0,0)
        # (sigma*h, sigma*b, sqrt(r2)*c, sqrt(r2)*d) is on S^3.
        v2 = sigma*sigma*(h*h+b*b)
        r2 = 1-v2
        assert v2+r2*(c*c+d*d) == 1
        # Residual vector = sigma*(h,b)*(1-sqrt(r2)).
        assert d*b+c*h == -h and d*h-c*b == -b
        assert radical_sign(1-v2,-1,r2) <= 0  # 1-sqrt(r2) <= v2
        assert v2**3 <= 64*sigma**6
        for a,e,i,j,k in product((-1,-3), (-2,3), (-3,2), (-1,4), (-1,1)):
            K = Q(k,257)
            planar = (i+K)+2*j*t+(K-i)*t*t+(e-a*t)*y
            old = a*h+e*b+i*c+j*d+K
            assert old*(1+t*t) == planar and old
            u, v = a*h+e*b+K, i*c+j*d
            assert -a+sigma*K > 0  # fixed pole
            assert radical_sign(u,v,r2) == sign(old)
            assert radical_sign(sign(old)*u-Q(1,65536),sign(old)*v,r2) > 0
            count += 1
            hits += old < 0
        # Free cubic -> bilinear family.
        z, eta = y, sigma
        for a, j in product(range(-3,4),(-2,5)):
            p = t*t+j*t+Q(1,13)
            score = t*t+eta*p+(-1+eta*a*t)*(t*t+eta*z)
            orig = p+a*t**3-z
            assert score == eta*orig+eta*eta*a*t*z
            assert sign(score) == sign(orig) != 0
            cubic += 1
    print(f"scroll to bounded balls: {count} exact radical signs, {hits} hits, common pole excluded")
    print(f"cubic to scroll: {cubic} signs")


if __name__ == "__main__":
    ellipse()
    scroll()
