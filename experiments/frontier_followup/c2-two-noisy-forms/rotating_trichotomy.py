"""Exact finite checks for rotating-trichotomy.md (standard library only)."""
from fractions import Fraction as R
from itertools import product


def charts():
    # For j=2 solve h+tb+b^2=0; p=u^2. For j=3 solve
    # h+tb+h^2=0; p=u^3. Keep the same t as a known exact curve row.
    totals = [0, 0, 0]
    for j, n, sign, direction in product(
            (1, 2, 3), range(12, 25), (-1, 1), (-1, 0, 1)):
        v = sign*R(1, 2**n)
        k = 32
        a = (0, 1, v*v)[j-1]
        metric = 1+v*v
        b0 = -v**j/(metric+a*a)
        t = -v-a*b0
        h0 = v*b0
        L0 = t*t+metric*b0*b0
        root_g = abs(b0)/(2*k)
        g = root_g**2
        z = direction*b0/(100*k**3)
        if j == 1:
            u, b = v, b0+z
        elif j == 2:
            u, b = v-z, b0+z
        else:
            u = v+z*v*v
            b = (-t-u)/(u*u)
        h = u*b
        L = t*t+h*h+b*b
        e = b-b0
        q1, q2 = ((0, h*b), (b*b, h*h-h*b), (h*h, 0))[j-1]
        assert h+t*b+q1 == 0
        assert abs(t*h+L*b+q2) <= root_g**3
        assert abs(b) > k*root_g
        if j == 1:
            # b0=-u/(1+u^2), h0=-u^2/(1+u^2), L0=u^2+u^2/(1+u^2).
            assert u**4 <= g
            assert abs(b-(-u+u**3+e)) < g
            assert abs(h+u*u) < 2*g
            assert abs(L-2*u*u) < 2*g
        else:
            assert abs(e) <= abs(t)**j/k**3
            assert abs(t)**j*abs(e) <= g/k
            assert abs(h-(-t*b+(h0+t*b0))) < g/k
            assert abs(L-L0) < g/k
        totals[j-1] += 1
    print("chart checks at residual <= gamma^(3/2), counts for j=1,2,3:", *totals)


def solve3(rows):
    rows = [list(r) for r in rows]
    for j in range(3):
        p = rows[j][j]
        assert p
        rows[j] = [v/p for v in rows[j]]
        for i in range(3):
            if i != j:
                a = rows[i][j]
                rows[i] = [x-a*y for x, y in zip(rows[i], rows[j])]
    return tuple(r[3] for r in rows)


def curve(t):
    # h=-tb, q2=-h^2, Q(h,b)=h^2+b^2.  kappa=1.
    P = t*t/(1+t*t)
    V = t*t+(1+t*t)*P*P
    return P, V


def central():
    # Force three exact crossings before a tail. Simply clipping both
    # tests at the earlier cutoff would not check the orientation issue.
    cases = rows = 0
    for sign, n in product((-1, 1), range(28, 41)):
        r = R(1, 2**n)
        Bi, Bj = sign*2, -sign
        eqs = []
        for t in (2*r, 4*r, 6*r):
            _, V = curve(t)
            eqs.append((R(1), t, V, -(1-Bj*t)*V/(1-Bi*t)))
        c0, c1, c2 = solve3(eqs)
        assert max(abs(c0), abs(c1), abs(c2+1)) < R(1, 2**20)
        prefix = []
        for t in (r, 3*r, 5*r, 7*r, R(1, 64)):
            P, V = curve(t)
            li, lj = 1-Bi*t, 1-Bj*t
            qi, qj = -V, c0+c1*t+c2*V
            if t < R(1, 64):
                b = -(qi/li+qj/lj)/2
            else:
                b = P
            Si, Sj = qi+li*b, qj+lj*b
            D = li*Sj-lj*Si
            assert D == li*(qj-qi)+(Bj-Bi)*t*qi
            assert Si*Sj < 0 and (D > 0) == (Si < 0)
            assert abs(b-P)*2**20 < t*t
            # True L instead of V also gives the same strict signs.
            delta_L = (1+t*t)*(b*b-P*P)
            assert Si*(Si+delta_L) > 0 and Sj*(Sj+c2*delta_L) > 0
            prefix.append(1 if D > 0 else -1)
            rows += 1
        assert prefix == [-sign, sign, -sign, sign, sign]
        cases += 1
    print(f"central tests: {cases} forced three-crossing pairs, {rows} private rows,"
          " no fifth alternation in the tail")


def fourth_contact():
    count = 0
    for n, d, kappa in product(range(8, 17), (-7, 3), (R(-2, 5), R(1, 3))):
        x0 = R(n, 8)
        a = 4*d*x0
        lam = R(d)/a
        p = 1/lam

        def q(x):
            return -d*kappa*(x0**4-4*x0**3*x+6*x0**2*x*x)

        assert q(p) == -81*kappa*d*x0**4 != 0
        for i in range(8, 17):
            x = R(i, 8)
            assert q(x)+kappa*(a-d*x)*x**3 == -kappa*d*(x-x0)**4
            # Derivative check via the degree-3 formal quotient jet.
            q0 = q(x)
            q1 = -d*kappa*(-4*x0**3+12*x0*x0*x)
            q2 = -6*d*kappa*x0*x0
            jet = R(0)
            for c in (x*q0, q0+x*q1, q1+x*q2, q2):
                jet = (c/a+lam*jet)/(1-lam*x)
            assert 6*jet == 6*lam**2*q(p)/(a*(1-lam*x)**4) != 0
            count += 1
    print(f"quartic contacts: {count} pole and third-derivative identities")


def negative_control():
    # A true curve row (zero residual) at which |Z| >> gamma.
    for n in range(12, 25):
        t = R(1, 2**n)
        P, V = curve(t)
        gamma = t**5
        q0 = -(V+t*t)/2
        assert q0+V > 100*gamma and q0+t*t < -100*gamma
        assert (1+t*t)*P*P == V-t*t
    print("negative control: 13/13 naive quadratic truncations reverse the sign")


if __name__ == "__main__":
    charts()
    central()
    fourth_contact()
    negative_control()
