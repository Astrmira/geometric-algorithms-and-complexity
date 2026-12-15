"""Exact arithmetic checks for rotating-circle.md; no nonstandard packages."""
from fractions import Fraction as R
from itertools import product


def metric(h, b):
    return (h+b)**2 + b**2


def quad(k, h, b):
    if k == 1:
        return h*h, h*b
    if k == 2:
        return h*h, h*h
    if k == 3:
        return h*h, R(0)
    if k == "shift":
        return h*h+b*b, h*h-h*b
    assert k == "inf"
    return b*(h+b), -h*(h+b)


def cubic(k, h, b):
    if k == 1:
        return h*(h*h+b*b)
    if k == 3:
        return h**3
    if k == "inf":
        return R(0)
    return h*h*(h+b)


def point(k, u, b):
    h = b*u
    r, _ = quad(k, u, 1)
    t = -u - b*r
    l = t*t + metric(h, b)
    x, y = quad(k, h, b)
    p = cubic(k, u, 1)
    assert h*x + b*y == b**3*p == cubic(k, h, b)
    a = metric(u, 1) + r*r
    assert h+t*b+x == 0 and a > 0
    second = b*b*(p+b*a)
    assert t*h+l*b+y == second
    H, B, C, D = (z/(1+l) for z in (2*h, 2*b, 1-l, 2*t))
    assert metric(H, B) + C*C + D*D == 1
    q1, q2 = quad(k, H, B)
    assert (1+C)*H + D*B + q1 == 0
    assert D*H + (1-C)*B + q2 == 4*second/(1+l)**2
    return t, l, h, second


def equations():
    count = exact = 0
    for k, i in product((1,2,"shift",3,"inf"), range(-12,13)):
        u = R(i, 4)
        q1, _ = quad(k, u, 1)
        b0 = -cubic(k, u, 1)/(metric(u, 1)+q1*q1)
        for b in (b0, R(0), R(3,7), R(-2,9)):
            *_, residual = point(k, u, b)
            if b == b0:
                assert residual == 0
                exact += 1
            count += 1
    print(f"local identities: {count}, of which {exact} checked on second curve")


def hard_tables():
    sigma = R(1,2**48)
    eta = R(1,2**13)
    for k, m, e in [(1,1,2), (2,3,7), ("shift",3,7), (3,4,9), ("inf",1,3)]:
        count = hits = 0
        for i, j, a, e1, e2 in product(range(-4,5),range(-3,4),(-3,-1),(-1,2),(2,-1)):
            T, z = R(i,2), R(j,2)
            e0 = R(1,17)
            old = z - e0 - e1*T - e2*T*T - a*T**3
            assert old
            if k in (2, "shift"):
                q1 = quad(k, R(0), R(1))[0]
                kap = -1/(metric(0,1)+q1*q1)
                d = -2*kap*q1
                assert (d != 0) == (k == "shift")
                u = -sigma*T
                b = kap*sigma**2*T*T + sigma**3*z
                t, l, h, res = point(k,u,b)
                score = b - kap*l - sigma**3*e0 - sigma**2*e1*t - sigma*e2*l + (a-kap*d)/kap*h
                # fixed pole h=t=0, b=1/8
                assert R(1,8)-kap*metric(0,R(1,8))-sigma**3*e0-sigma*e2*metric(0,R(1,8))>0
            else:
                Y = T*T+eta*z
                d0,d1,d2,l1 = -eta*e0, -eta*e1, -1-eta*e2, -eta*a
                assert (d0+d1*T+d2*T*T+(1+l1*T)*Y)*old > 0
                if k == 3:
                    b = sigma**3*Y
                    t, l, h, res = point(k, -sigma*T, b)
                    score = sigma**4*d0+sigma**3*d1*t+sigma**2*d2*l+sigma*b-l1*h
                    # h=-1/8,t=b=0
                    assert sigma**4*d0+sigma**2*d2*metric(R(-1,8),0)+l1/8 > 0
                else:
                    b = sigma*Y
                    t, l, h, res = point(k, -T, b)
                    score = sigma*(d0+d1*t+d2*l)+b-l1*h
                    assert sigma*(d0+d2*metric(0,R(1,8)))+R(1,8)>0
            assert score*old > 0
            assert abs(score)/(1+l) >= sigma**m * eta/1000
            assert abs(res) < 10**5 * sigma**e
            count += 1
            hits += score < 0
        print(f"k={k}: margin scale sigma^{m}, residual O(sigma^{e}), {count} signs, {hits} hits")


def tube():
    layers = 0
    for n in range(1, 81):
        gamma = R(1, 2**(24*n))
        delta = R(1, 2**(54*n))
        assert delta**4 == gamma**9
        for j in range(5*n, 6*n+1):
            s = R(1,2**j)
            w = delta/s**6
            assert gamma**3 <= s**12 and s**24 <= gamma**5
            assert w <= s**3 and w*s <= gamma and s**6 <= gamma
            assert (w/s**3 == 1) == (w*s/gamma == 1) == (j == 6*n)
            layers += 1
    print(f"triple-root endpoint: {layers} exact dyadic layers, including tight inner edges")


def interpolations():
    # Three zeros with multiplicities are allowed. Test (5) on an exact
    # quartic g and a signed cubic times a nonvanishing linear factor f.
    count = 0
    for coeff, roots in product((-1,1), ((8,8,8),(8,9,10),(8,12,12),(8,10,16))):
        xs = tuple(R(i,128) for i in roots)
        a,b,c = xs
        for i in range(32,65):
            t = R(i,512)
            g = coeff * t**4
            h = coeff * ((a*a+b*b+c*c+a*b+a*c+b*c)*t*t
                         + (a*b*c-(a+b+c)*(a*b+a*c+b*c))*t + a*b*c*(a+b+c))
            f = (t-a)*(t-b)*(t-c)*(10+coeff*t)
            assert g-h == coeff*(t+a+b+c)*(t-a)*(t-b)*(t-c)
            assert abs(g-h) <= abs(f)/16
            count += 1
    print(f"cubic comparison: {count} exact ordinary and confluent interpolation tests")


if __name__ == "__main__":
    equations()
    hard_tables()
    tube()
    interpolations()
