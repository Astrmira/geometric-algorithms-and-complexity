"""Rational interval controls for moving-lifts.md, Python 3.9+."""
from equal_tangent import Q, box, p, product


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def scale(t, v):
    return tuple(t*z for z in v)


def S(v):
    return box(1-dot(v, v)).sqrt()


def chart(q, rho, x, D, rho0):
    k = box(1+dot(q, q)).sqrt()
    V = scale(1/k, q)
    v = scale(D/box(1+D*D*rho0*rho0*dot(x, x)).sqrt(), x)
    w = tuple(a-rho*b for a, b in zip(V, v))
    diff = S(w)-S(V)
    f = diff/rho
    phi = (diff-rho*dot(w, v)/S(w))/(D*D*rho*rho)
    return f, phi


def size(t):
    return max(abs(t.a), abs(t.b))


def check(A, D, shift, sign, axis):
    P = A*D
    eta = 2**10*P**3
    H = 1+P/eta
    assert P**2*H < Q(1, 512)
    rho0 = Q(2, 3)
    ri, rj = Q(3, 2)+sign*A/8, Q(3, 2)-sign*A/16
    rhoi, rhoj = 1/ri, 1/rj
    qi = (A/8, A/32)
    qj = (qi[0]-A*p(-shift), qi[1])
    beta = tuple(D*(a-b)/eta for a, b in zip(qi, qj))
    t = D*D*(rhoj-rhoi)/eta
    bound = P*(abs(t)+sum(abs(b) for b in beta))
    L = p(-12)
    x, y, z, mid = (tuple(reversed(v)) if axis else v for v in (
        (-L/2, Q(0)), (L/2, Q(0)), (Q(0), Q(1, 16)), (Q(0), Q(0))))
    wrong = False

    def data(v):
        nonlocal wrong
        fi = chart(qi, rhoi, v, D, rho0)[0]
        fj = chart(qj, rhoj, v, D, rho0)[0]
        phi = chart(qi, rho0, v, D, rho0)[1]
        common = chart((0, 0), rho0, v, D, rho0)[1]
        exact = (fi-fj)/eta
        linear = dot(beta, v)
        approx = linear+t*phi
        assert size(exact-approx) <= 16*bound*dot(v, v)+p(-32)
        miss = exact-linear-t*common
        wrong |= (miss.a > 100*bound or miss.b < -100*bound)
        return exact, phi

    X, Y, Z, M = map(data, (x, y, z, mid))
    intercept = 2-min(X[0].a, Y[0].a, Z[0].a)
    for e in (X, Y, Z):
        assert (e[0]+intercept).a >= 2
    # The chord midpoint at a fixed cut has lift strictly above
    # the projected graph. Its augmented score uses +t*u.
    u0 = (X[1]+Y[1])/2-M[1]
    assert u0.a > 0
    for frac in (Q(0), Q(1, 2), Q(1)):
        s = frac*64*L**2/(dot(z, z)+L**2/4)
        w = (1-s)/2
        a, b = data(scale(s, z))
        u = w*(X[1]+Y[1])+s*Z[1]-b
        if frac == 1:
            assert (u-u0).a > L*L
        assert u.a >= 0
        h = a+t*u
        avg = w*(X[0]+Y[0])+s*Z[0]
        assert size(avg-h) <= 128*L**2*bound+p(-32)
        assert (h+intercept).a >= 1-128*L**2*bound
    return int(wrong)


if __name__ == "__main__":
    for ad, dd in ((5, 35), (20, 20), (35, 5)):
        tests = 0
        common_errors = 0
        for shift, sign, axis in product((4, 44, 74), (-1, 1), (False, True)):
            common_errors += check(p(-ad), p(-dd), shift, sign, axis)
            tests += 1
        if ad == 5:
            assert common_errors
        print(f"A=2^-{ad} D=2^-{dd}: {tests} pairs x 3 heights PASS; "
              f"fixed zero-slope lift exceeds 100x scale for {common_errors} pairs")
