"""Integer checks for primal-chords.md, with no floating point decisions."""
from itertools import product
from fractions import Fraction as Q
from primal_gates import root, floor, exact, distance, digit


def check(d, orient, jump):
    D, A, R = Q(1, 4), Q(1, 2), Q(3, 2)
    n = 2**d
    delta = Q(1, n**2)
    xi = delta/32
    mu = xi**2/(4*n)
    B = int(4096/mu)
    theta0 = Q(1, 16*B**d)
    sig = D*theta0*mu/16
    # Even gaps are close to the minimum permitted relative size.
    offsets = [(A/256)*(n*n+2*t)/n**2/2**(jump if t < n//2 else 0) for t in range(n)]
    assert offsets[-1] <= A/128
    assert all(u/v <= 1-delta for u, v in zip(offsets, offsets[1:]))
    eta = D**2*offsets[0]*theta0**4*mu**3/2**16
    scale = 2**(eta.denominator.bit_length()+10)
    work = 64*scale
    a = [digit(s, B, d) for s in range(n)]
    origin = (0, 0, 0)
    pole = (0, 0, exact(R, scale))

    def rounded(x):
        return Q(floor(x, work), work)

    def lam(t, W, x=0):
        u = offsets[t]
        b = 1+orient*W
        A2 = R**2*b**2+W**2/4+sig**2*x**2
        A1 = -2*R**2*b-sig**2*x**2
        A0 = R**2-(R-orient*u)**2
        result = rounded(2*A0/(-A1+orient*root(A1**2-4*A2*A0, work)))
        assert u/16 <= result <= u
        return result

    W, z = [Q(4)]*n, [Q(0)]*n
    z[-1] = 1/lam(n-1, W[-1])
    for t in reversed(range(n-1)):
        W[t] = W[t+1]
        # Numerical construction only. Certify the rounded balls below.
        for _ in range(32):
            W[t] = rounded(W[t+1]+(1-z[t+1]*lam(t, W[t]))/n)
        z[t] = 1/lam(t, W[t])
        assert z[t+1] <= (1-xi)*z[t]
        assert 4 <= W[t+1] < W[t] <= 5
        assert abs(W[t]-W[t+1]-(1-z[t+1]/z[t])/n) < mu/2**20
    balls = {}
    for s, t in product(range(n), repeat=2):
        r = R-orient*offsets[t]
        assert 1 <= r <= 2
        L = lam(t, W[t], a[s])
        center = tuple(floor(x, scale) for x in
                       (sig*L*a[s], -L*W[t]/2, R*(1+orient*W[t])*L))
        assert distance(center, origin) <= exact(A/2, scale)**2
        balls[s, t] = center, exact(r-eta, scale)**2, exact(r+eta, scale)**2

    points = set()
    total = hits = dyadic = 0
    for w in range(n):
        for last in range(w, n):
            if w == last:
                g = (1-xi/2)/(n*z[w])
            else:
                g = (W[w]-W[last])/(z[w]-z[last])
            c = W[w]-g*z[w]
            assert 3 <= c <= 5
            m = root(c+g-mu, work)
            for t in range(n):
                test = c+g*z[t]-W[t]-mu
                assert test <= -mu/2 if w <= t <= last else test >= mu/2
            for j in range(d+1):
                width = 2**(d-j)
                theta = Q(1, 16*B**j)
                Y = theta**2
                G = Y*g
                is_grid = last == w+2**j-1 and w % 2**j == 0
                for v in range(0, n, width):
                    X = a[v]+theta*m
                    A2 = sig**2*(1+1/(4*R**2))
                    L = 1-2*sig**2*orient*Y
                    A0 = X**2+sig**2*Y**2-G
                    T = 2*A0/(L+root(L**2-4*A2*A0, work))
                    assert abs(T) <= 1
                    point = tuple(floor(x, scale) for x in
                                  (sig*X, sig**2*(-orient*T-Y), R-sig**2*T/(2*R)))
                    assert distance(point, pole) <= exact(D/2, scale)**2
                    assert point not in points
                    points.add(point)
                    for (s, t), (center, lo, hi) in balls.items():
                        hit = v <= s < v+width and w <= t <= last
                        dsq = distance(point, center)
                        assert dsq <= lo if hit else dsq >= hi
                        hits += hit
                        total += 1
                        dyadic += is_grid
    assert total == (2*n-1)*n*(n+1)//2*n*n
    assert hits == (d+1)*n*n*(n+1)*(n+2)//6
    assert dyadic == (d+1)*n**3
    print("d", d, "e", orient, "jump", jump, "data", len(points),
          "all", total, "hits", hits, "grid", dyadic)


if __name__ == '__main__':
    for e in (-1, 1):
        for depth in range(1, 4):
            check(depth, e, 0)
        check(3, e, 1103)
