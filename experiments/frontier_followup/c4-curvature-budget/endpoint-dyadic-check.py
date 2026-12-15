"""Exact finite mesh and replication tests for endpoint-dyadic.md."""
from fractions import Fraction as Q
from itertools import combinations
from math import factorial
from pathlib import Path
from runpy import run_path

base = run_path(str(Path(__file__).with_name("endpoint-transfer-check.py")))
t, delta, m = (base[s] for s in ("t", "delta", "m"))
gt, pt, H, ell, W = (base[s] for s in ("gt", "pt", "H", "ell", "W"))
w2 = base["Ut"]+base["E"]*delta*t/2
w = w2.sqrt()
L = base["At"]*w2+base["Bt"]
G, J = -L.sqrt()*L/2, w*base["At"]*L*L/2
N = 1 << 4096
assert N*t**32 == 1 and N % base["M"] == 0


def rd(box):
    # Pick a dyadic center/site using a certified enclosure of its ideal value.
    assert (box.hi-box.lo)*(1 << 950) < base["M"]
    return box.lo*(N//base["M"])


def nearest_exp(x):
    # Prove the unique nearest-grid rounding by Taylor remainder bounds.
    assert isinstance(x, Q) and abs(x) < 1
    y = Q(1)
    for k in range(40, 0, -1):
        y = 1+y*x/k
    err = 3*abs(x)**41/factorial(41)
    z = round(y*N)
    assert abs(y*N-z)+err*N < Q(1, 2)
    return z


def shape(beta):
    # Same finite ideal patch as endpoint-transfer-check, at actual mesh nodes.
    u = 1-beta*beta
    s = t*(1+u)
    assert ((s-t)/t**9).denominator == 1
    g = gt+pt*t*u+m*(t*u)**2/2-delta*t*t*(1-beta-u/2)
    a, b = nearest_exp(g+s), nearest_exp(g-s)
    assert N//2 < b < a < 2*N
    # Log errors are <=1/N each by MVT. Thus |v*-v|<=1/N and
    # |z*-g(v*)|<=4/N if |g'|<=3. Radius and derivative scaling checks.
    assert Q(2, N) + t**9/2 < t**9
    assert 4*(4/t**9)**3/N < Q(1, 1 << 600)
    return a, b



def inside(x, y, h, k, a, b):
    # Coordinates and semiaxes are integers in units of 1/N.
    d = ((x-h)*b)**2+((y-k)*a)**2-(a*b)**2
    assert d
    return d < 0


def count(p, q):
    cols, rows = base["alternation"](p, q)
    labels, sites = [], []
    for col in cols:
        a2, b2, dw, height = base["patch"](col)
        v = w+dw
        norm = (a2*v*v+b2).sqrt()
        h = rd(a2*v/norm)
        k = rd(height-b2/norm)
        labels.append((h, k, *shapes[col[0]]))
    for X, Y in rows:
        x = base["I"](ell*X)
        y = w*x+(G-H*t*ell)*x*x+(J+H*t)*x*x*x+W*Y
        sites.append((rd(x), rd(y), [base["cubic"](c, X) > Y for c in cols]))
    n = 0
    for tangent in (False, True):
        shifts = [(j*N//32, rd(w*Q(j, 32))) if tangent else (0, j*8*N)
                  for j in range(4)]
        if tangent:
            cx, cy = labels[0][:2]
            for sx, sy in shifts:
                assert all(inside(cx-sx, cy-sy, *label) for label in labels)
        else:
            assert len({a[0]+dx for a in labels for dx, _ in shifts}) <= 2
        for i, (sx, sy) in enumerate(shifts):
            for j, (tx, ty) in enumerate(shifts):
                for x, y, trace in sites:
                    for bit, label in zip(trace, labels):
                        assert inside(x+sx-tx, y+sy-ty, *label) == (i == j and bit)
                        n += 1
    return n


if __name__ == "__main__":
    assert __debug__
    betas = [Q(1, d) for d in (512, 64, 32, 8, 4, 2)] + [Q(3, 4)]
    shapes = {p: shape(p) for p in betas}
    assert len({Q(a, b) for a, b in shapes.values()}) == len(shapes)
    signs = sum(count(p, q) for p, q in combinations(betas, 2))
    print(f"mesh nodes: {len(betas)}, exact nearest dyadic semiaxes: {2*len(betas)}")
    print(f"strict integer incidence tests: {signs} ({signs//2} per replication mode)")
    print("four copies; tangent: shared interior; vertical: <=2 center lines per pair")
