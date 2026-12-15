"""Integer checks for primal-slack.md, with no floating point decisions."""
from itertools import product
from fractions import Fraction as Q
from primal_gates import root, floor, exact, distance, digit


def check(d, extra):
    n = 2**d
    D, L, k = Q(1, 4), Q(1, 2), Q(1, 2**extra)
    P = 2+L
    A = L*(1+k)
    offsets = [L*(1+Q(t, n)) for t in range(n-1)]+[2*L]
    delta = min(v-u for u, v in zip(offsets, offsets[1:]))/(2*L)
    xi = delta/32
    mu = xi**2/(4*n)
    B = int(4096/mu)
    theta0 = Q(1, 16*B**d)
    eta = D**2*min(L, A-L)*theta0**6*mu**3/2**28
    scale = 2**(eta.denominator.bit_length()+10)
    work = scale*64
    rho = root(k*theta0**2*mu/1024, work)
    sig = root(D**2*rho**2*theta0**2*mu/1024, work)
    a = [digit(s, B, d) for s in range(n)]
    pole = (0, 0, exact(P, scale))
    W, z = [Q(4)]*n, [Q(0)]*n
    z[-1] = P*(1+W[-1])/offsets[-1]
    for t in reversed(range(n-1)):
        V = 1+W[t+1]+Q(1, n)
        E = z[t+1]*offsets[t]/(P*n)
        W[t] = (V+root(V**2-4*E, work))/2-1
        z[t] = P*(1+W[t])/offsets[t]
        assert z[t+1] <= (1-xi)*z[t]
        assert 4 <= W[t+1] < W[t] <= 5
    balls = {}
    for s, t in product(range(n), repeat=2):
        r = P-offsets[t]
        assert 1 <= r <= 2
        lam = 1/z[t]
        Z = P-root(r**2-rho**2*W[t]**2*lam**2/4+sig**2*lam*(1-lam)*a[s]**2,work)
        center = tuple(floor(x, scale) for x in
                       (sig*lam*a[s], -rho*W[t]*lam/2, Z))
        for other, _, _ in balls.values():
            assert distance(center, other) < exact(A, scale)**2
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
                    A2 = sig**2*(1/rho**2+1/(4*P**2))
                    L = 1-2*sig**2*Y/rho**2
                    A0 = X**2+sig**2*Y**2/rho**2-G
                    T = 2*A0/(L+root(L**2-4*A2*A0, work))
                    assert abs(T) <= 1
                    point = tuple(floor(x, scale) for x in
                                  (sig*X, -sig**2*(T+Y)/rho, P-sig**2*T/(2*P)))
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
    print("d", d, "slack 2^", -extra-1, "data", len(points),
          "all", total, "hits", hits, "grid", dyadic)


if __name__ == '__main__':
    for depth in range(1, 4):
        check(depth, 0)
        check(depth, 255)
