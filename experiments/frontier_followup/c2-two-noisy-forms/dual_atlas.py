"""Exact finite checks for dual-atlas.md. Uses only standard library and local helpers."""
from math import isqrt
from dual_ordered import Q, blocks, read, sqrt, floor, integer, square_dist, dyadic_list


def chart(z, a, b, A):
    """Translate up by A/4, then rotate the north axis to stereographic (a,b)."""
    x, y, height = z
    height += A/4
    corr = 2*(height-x*a-y*b)/(1+a*a+b*b)
    return x+a*corr, y+b*corr, corr-height


def scaled_revolution(d, t, A, R, jump):
    # d+1 dyadic radii, plus optional arbitrary extra decay.
    n = 1 << d
    shifts = [6+24*i+(jump if i else 0) for i in range(d+1)]
    m = [A/2**k for k in shifts]
    e = [(u.denominator.bit_length()-1+1)//2 for u in m]
    L = [Q(1, 4**j) for j in e]
    assert all(l <= u < 4*l for u, l in zip(m, L))
    rho = t/64
    x = [rho*32**j/2**(e[d]-e[d-j]) for j in range(d+1)]
    y = [rho*32**(d-i)/2**(e[d]-e[0]) for i in range(d+1)]
    a = [read(s, d, x) for s in range(n)]
    b = [read(s, d, y) for s in range(n)]

    def phi(k, u, v):
        w = m[0]+k*(1-u*u)/(1+u*u)
        return w*2*v/(1+v*v), k*2*u/(1+u*u), w*(1-v*v)/(1+v*v)

    pts = {(s, f): phi(R, u, v) for s, u in enumerate(a) for f, v in enumerate(b)}
    balls = {}
    for i, j, s, l in blocks(d):
        alpha = L[i]*x[j]**2
        assert alpha == L[0]*y[i]**2
        balls[i, j, s, l] = phi(m[i]+alpha/4, a[s], b[l]), R-m[i]
    return pts, balls, t*t*m[-1]/2**20


def scaled_ordered(d, t, A, R, jump):
    n = 1 << d
    gaps = [(j & -j)**2 * (2**jump if j >= n//2 else 1) for j in range(1, n)]
    g = A/2**(6+sum(gaps).bit_length())
    rs = [R]
    for step in gaps:
        rs.append(rs[-1]+g*step)
    dyadic_list(rs)
    assert rs[-1]-rs[0] <= A/64
    eta = t*t*g/2**(72*d+15)
    work = 2**(eta.denominator.bit_length()+40)
    sig = t/2**(16*d)
    v = [Q(1, 2**(32*d+8*i)) for i in range(d+1)]
    x = [Q(1, 2**(8*j)) for j in range(d+1)]
    a = [read(s, d, x) for s in range(n)]
    V = [read(s, d, v) for s in range(n)]
    A2 = R**2+t**2/4

    def root(linear, const):
        return Q(floor((sqrt(linear**2-4*A2*const, work)-linear)/(2*A2), work), work)

    q, H = [Q(0)], [Q(0)]
    for k in range(1, n):
        w = (V[k]+V[k-1])/2
        qt = root(2*R**2-sig**2*w, R**2-rs[k]**2-sig**2*(H[-1]-q[-1]*w))
        assert (rs[k]-rs[k-1])/6 <= qt-q[-1] <= 3*(rs[k]-rs[k-1])
        H.append(H[-1]+(qt-q[-1])*w)
        q.append(qt)
    pts = {}
    for s in range(n):
        for k in range(n):
            G = q[k]*V[k]-H[k]
            c0 = a[s]**2+(sig/t)**2*V[k]**2-G
            lin = 1+2*(sig/t)**2*V[k]
            T = 2*c0/(lin+sqrt(lin**2-4*sig**2*(1/t**2+1/(4*R**2))*c0, work))
            pts[s, k] = sig*a[s], sig**2*(T-V[k])/t, R-sig**2*T/(2*R)
    balls = {}
    for i, j, s, l in blocks(d):
        X, u = a[s], l+2**j-1
        p = max(g/6, q[u]-q[l])
        alpha = p*v[i]
        lam = alpha/x[j]**2
        c0 = R**2*(1-lam)**2+sig**2*lam**2*X**2-rs[u]**2
        c0 -= sig**2*(lam*X**2+H[u]-alpha/64)
        qt = root(2*R**2*(1-lam), c0)
        assert q[u] <= qt <= q[u]+8*lam
        c = sig*lam*X, -t*qt/2, R*(lam-qt)
        balls[i, j, s, l] = c, rs[u]
    return pts, balls, eta


def check(mode, d, count, aq, dq, jump):
    A, D, R = Q(1, 2**aq), Q(1, 2**dq), Q(3, 2)
    m = isqrt(count-1)+1
    t = D/(2**20*m)
    build = scaled_ordered if mode == "ordered" else scaled_revolution
    pts, balls, nominal = build(d, t, A, R, jump)
    # Round the target down to a dyadic; use rigorous integer comparisons below.
    eta = Q(1, 2**((nominal.denominator-1).bit_length()))
    scale = 2**(eta.denominator.bit_length()+8)
    points, tests = {}, {}
    radii = set()
    anchor = (0, 0, integer(R+A/4+(A/64 if mode == "revolution" else 0), scale))
    for k in range(count):
        a, b = D*(k%m)/(64*m), D*(k//m)/(64*m)

        def lifted(z):
            return tuple(floor(y, scale) for y in chart(z, a, b, A))

        for cell, z in pts.items():
            image = lifted(z)
            assert square_dist(image, anchor) < integer(D/2, scale)**2
            points[k, cell] = image
        for label, (c, r) in balls.items():
            assert 1 <= r <= 2
            radii.add(r)
            center = lifted(c)
            assert square_dist(center, (0, 0, 0)) < integer(A/2, scale)**2
            tests[k, label] = center, integer(r-eta, scale)**2, integer(r+eta, scale)**2
    n = 1 << d
    assert len(set(points.values())) == count*n*n
    assert len(set(tests.values())) == count*n*(d+1)
    assert len(radii) == (n if mode == "ordered" else d+1)
    within = cross = hits = 0
    for (k, (i, j, s, l)), (center, lo, hi) in tests.items():
        for (copy, (x, y)), pt in points.items():
            hit = copy == k and s <= x < s+2**i and l <= y < l+2**j
            dist = square_dist(center, pt)
            assert dist <= lo if hit else dist >= hi
            hits += hit
            cross += copy != k
            within += copy == k
    assert within == count*(d+1)*n**3 and cross == within*(count-1)
    assert hits == count*(d+1)*n**2
    print(mode, "depth", d, "copies", count, "A,D exponents", aq, dq, "jump", jump,
          "radii", len(radii), "bits", scale.bit_length()-1,
          "local", within, "cross", cross, "hits", hits)


if __name__ == "__main__":
    for kind in ("ordered", "revolution"):
        for args in ((1, 17, 0, 0, 0), (2, 6, 2, 77, 0),
                     (3, 4, 153, 0, 511), (4, 3, 18, 15, 0)):
            check(kind, *args)
