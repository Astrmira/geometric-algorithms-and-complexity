"""Exact finite checks for the off-table comparison in 120-121."""
from itertools import product
from random import Random

RADICES = (2, 3, 4, 3, 2)
WORDS = tuple(product(*map(range, RADICES)))
B = [1]
for m in RADICES:
    B.append(16*3**(m-1)*B[-1])
H = {h: 1+sum(3**z*b for z, b in zip(h, B)) for h in WORDS}
C = 2**32


def output_map(mixed, rng):
    switches = {}
    outputs = {}
    for h in WORDS:
        v = ()
        for i, z in enumerate(h):
            key = (v, h[i+1:])
            if key not in switches:
                switches[key] = rng.sample(range(RADICES[i]), RADICES[i])
            v += (switches[key][z],)
        outputs[h] = v
    assert len(set(outputs.values())) == len(WORDS)
    vertical = {}
    for v in WORDS:
        y = {}
        for i, z in enumerate(v):
            if i in mixed:
                if z:
                    y[B[i]] = z
            else:
                y[3*3**z*B[i]] = 1
        vertical[v] = y
    return outputs, vertical


def difference_power(y, center, power):
    # Integer coefficients in 1/C. Test x^2-2x+C^(-4*xi)|y-center|^power < 0.
    diff = y.copy()
    for e, v in center.items():
        diff[e] = diff.get(e, 0)-v
    diff = {e: v for e, v in diff.items() if v}
    side = 1 if diff[min(diff)] > 0 else -1
    p = {0: 1}
    for _ in range(power):
        new = {}
        for e, v in p.items():
            for f, w in diff.items():
                new[e+f] = new.get(e+f, 0)+side*v*w
        p = new
    assert sum(map(abs, p.values()))+3 < C
    return p, side


def exact(h, xi, p):
    # Including cases with equal leading exponents. The l1 norm above
    # bounds all lower terms, so no evaluation of a huge power is needed.
    e = 4*H[h]
    f = min(p)+4*xi
    if e != f:
        return e < f
    g = p.copy()
    g[e-4*xi] -= 2
    g[2*e-4*xi] = g.get(2*e-4*xi, 0)+1
    return next((g[j] < 0 for j in sorted(g) if g[j]), False)


def audit(mixed, seed, trials):
    rng = Random(seed)
    out, vert = output_map(mixed, rng)
    signs = bulk = links = 0
    for _ in range(trials):
        t = rng.choice(WORDS)
        a = rng.choice(WORDS)
        power = rng.randint(1, 3)
        center = vert[t].copy()
        # Between leaves and strictly nearer t than any other leaf.
        center[B[-1]] = rng.choice((-1, 1))
        prev = max((x for x in H.values() if x < H[a]), default=-B[-1])
        span = H[a]-prev
        shifts = {1, span, max(1, span//2), min(span, B[2]//100)}
        matches = []
        for h, v in out.items():
            if v == t:
                continue
            p, side = difference_power(vert[v], center, power)
            j = next(i for i, (w, b) in enumerate(zip(v, t)) if w != b)
            E = B[j] if j in mixed else 3*3**min(v[j], t[j])*B[j]
            assert min(p) == power*E
            assert (side > 0) == ((v[j] > t[j]) == (j in mixed))
            if H[h] > H[a]:
                i = max(k for k in range(len(h)) if h[k] != a[k])
                if i < j:
                    matches.append((i, j))
            for D in shifts:
                xi = H[a]-D
                hit = exact(h, xi, p)
                signs += 1
                gap = 4*(xi-H[h])+power*E
                if abs(gap) > 16:
                    assert hit == (gap > 0)
                if H[h] <= H[a]:
                    continue
                if j < i:
                    assert not hit
                    continue
                if B[i] >= 1000 and D*100 <= B[i]:
                    z, digit = h[i], min(v[i], t[i])
                    if j > i:
                        expect = True
                    elif i in mixed:
                        expect = False
                    elif z == a[i]+1:
                        expect = power*3**digit >= 3**z
                    else:
                        expect = digit >= z+(power == 1)
                    assert hit == expect
                    bulk += 1
        matches.sort()
        for (_, end), (start, _) in zip(matches, matches[1:]):
            assert end <= start
            links += 1
    return signs, bulk, links


if __name__ == "__main__":
    stats = [audit(m, 120+i, 500) for i, m in enumerate(
        (set(), {1, 2}, {0, 3, 4}, set(range(5))))]
    a, b, c = map(sum, zip(*stats))
    print(f"{a} exact signs, {b} comparisons in the final segment, {c} adjacent matches")
