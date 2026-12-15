"""Exact finite checks for variable-distance.md; not a formal proof."""
from fractions import Fraction as F
from itertools import product


def norm2(t):
    return sum(x*x for x in t)


def scales():
    local = global_count = 0
    for d in [2, 3, 4, 8]:
        for eta in [F(1, 2), F(1, 4), F(1, 8)]:
            for r in [1, F(3, 2), F(7, 4), 2, 8, 32]:
                for i, j, k in product(range(-3, 4), repeat=3):
                    x = [F(i, 8), F(j, 8)] + [F(1, 8)]*(d-2)
                    c = [r+F(k, 4), F(1, 4)] + [F(0)]*(d-2)
                    dst = norm2([u-v for u, v in zip(x, c)])
                    if (r-eta)**2 < dst < (r+eta)**2:
                        continue
                    power = r*r-dst
                    for L in [F(1), F(2)]:
                        y = [u/L for u in x]
                        z = y+[norm2(y)]
                        # Large-radius regime, D=L and norm(x)<=D.
                        if r >= L:
                            assert norm2(x) <= L*L and norm2(c) <= (r+L)**2
                            coeff = [2*v/r for v in c]+[-L/r]
                            score = (r*r-norm2(c))/(L*r)+sum(a*b for a, b in zip(z, coeff))
                            assert score == power/(L*r)
                            assert abs(score) >= eta/L and norm2(coeff) <= 17
                            global_count += 1
                        if L <= r < 2*L:
                            assert all(abs(v) <= L/2 for v in x)
                            coeff = [2*v/L for v in c]+[-1]
                            score = (r*r-norm2(c))/(L*L)+sum(a*b for a, b in zip(z, coeff))
                            assert score == power/(L*L)
                            assert abs(score) >= eta/L
                            assert norm2(coeff) <= 4*(2+d)**2+1
                            local += 1
    print("large radius and dyadic tests:", global_count, local)


def powers():
    n = 0
    for d in range(2, 17):
        # Take even dyadic powers, so half-dimensional support
        # costs are all integral. Every level decays at least by 2.
        assert sum(F(1, 2**(j*d)) for j in range(32)) <= 2
        for j in range(32):
            L = 4**j
            D = 4**32
            assert (D//L)**d * (2**j)**d == D**d // 2**(j*d)
        for p, q in product([1, F(4, 3), 2, 3], [F(1, 5), F(1), F(2), F(5)]):
            beta = d/(d+q)
            assert beta*(1-q*(p-1)/(d+p*q)) == d/(d+p*q)
            n += 1
    print("dyadic identities:", 15*32, "critical exponents:", n)


if __name__ == "__main__":
    scales()
    powers()
