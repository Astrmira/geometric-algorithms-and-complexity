"""High precision stress checks; this is not interval arithmetic."""
from decimal import Decimal as D, getcontext
from itertools import product

getcontext().prec = 150
count = failures_uncorrected = 0
for S, H in [(5, 5), (5, 25), (25, 5), (15, 15)]:
    sigma, h = D(10)**(-S), D(10)**(-H)
    for X, Y, A, s in product(map(D, [-2, -1, 0, 1, 2]), map(D, range(6)),
                               map(D, [-1, 0, 1]), map(D, [1, 2, 3])):
        F = s*s*(X-A)**2+Y*Y-2*s*Y
        if not F:
            continue
        Q = 1+h*h*s*s
        M = (1+2*sigma**2*h**2*A*A*s*s-4*sigma**2*h**4*A*A*s**4).sqrt()
        cx, cy, cz = 2*sigma*h*h*A*s*s, 2*h*s*M/Q, -(1-h*h*s*s)*M/Q
        x, y = sigma*X, sigma*sigma*h*Y
        Z = sigma*sigma*(-X*X+2*h*h*Y*Y)/2
        zp = (1+2*Z-y*y).sqrt()-1
        def power(z):
            return ((x-cx)**2+(y-cy)**2+(z-cz)**2-1)/(2*sigma*sigma*h*h)
        assert abs(power(zp)-F) < 10000*(sigma*sigma+h*h)
        assert abs(power(zp)-F) < abs(F)/2
        failures_uncorrected += power(Z)*F < 0
        count += 1
assert failures_uncorrected > 0
print("150-digit checks, corrected:", count, "uncorrected sign reversals:", failures_uncorrected)

def root(v):
    return (1-sum(x*x for x in v)).sqrt()

pairs = 0
for a, b in product([2, 5, 10, 20], repeat=2):
    for i, j in product([-1, 0, 1], repeat=2):
        v = (D(10)**(-a), i*D(10)**(-a))
        w = (j*D(10)**(-b), D(10)**(-b))
        diff = tuple(x-y for x, y in zip(v, w))
        dot = sum(x*y for x, y in zip(v, w))
        err = root(diff)-root(w)-root(v)+1-dot/(root(v)*root(w))
        assert abs(err) <= 10*D(10)**(-2*(a+b))
        pairs += 1
print("mixed Taylor cancellations:", pairs)
