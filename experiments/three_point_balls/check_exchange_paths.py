"""Check two rounds of 117 against strict geometric signs, including shared hits."""
from itertools import product
from random import Random


RADICES = (3, 2, 5, 2)*2
FORWARD = {(0, b, 0): (1, b+3, 1) for b in (0, 1)}
SWAP = {**FORWARD, **{v: k for k, v in FORWARD.items()}}
MIDDLE = (1, 2, 0)
BAD = (0, 2, 1)


def mark(h):
    triples = h[1:4], h[5:8]
    if not all(q in SWAP or q in (MIDDLE, BAD) for q in triples):
        return 0
    return 2 if BAD in triples else 1


def change(w, i, z):
    return w[:i]+(z,)+w[i+1:]


def table(words):
    rng = Random(117)
    address = {w: w for w in words}
    for i in (0, 4):
        # Input-to-output maps keyed by the full exterior address.
        out = {}
        for w in address:
            if w[i] == 0:
                for z, v in enumerate(rng.sample(range(3), 3)):
                    out[change(w, i, z)] = change(w, i, v)
        address = {out[w]: h for w, h in address.items()}
        assert len(address) == len(words)
        yield out, address


def walk(words, rounds):
    paths = {a: (a, set()) for a in words if mark(a) == 1}
    for j, (out, address) in enumerate(rounds):
        i = 4*j+1
        visited = set()
        shared = 0
        for a, (w, hits) in paths.items():
            w = out[w]
            q = w[i:i+3]
            for k, y in enumerate(SWAP.get(q, q), i):
                for z in range(w[k]+1, y+1):
                    h = address[change(w, k, z)]
                    assert h not in hits and mark(h) != 2
                    hits.add(h)
                    if mark(h) and k == i+1:
                        assert h[i:i+3] == MIDDLE
                        shared += h in visited
                        visited.add(h)
                w = change(w, k, y)
            paths[a] = w, hits
        assert shared == 45
        assert {address[w] for w, _ in paths.values()} == set(paths)
    return paths


def encode(w):
    # Polynomials in 1/C. Store the exponent of x and the full sparse y.
    e, x, y = 1, 1, {}
    for i, (z, size) in enumerate(zip(w, RADICES)):
        x += 3**z*e
        if i % 4:
            y[3*3**z*e] = 1
        elif z:
            y[e] = z
        e *= 16*3**(size-1)
    return 4*x, y


def test_geometry(paths, words, final):
    pts = [(h, encode(h)[0], encode(v)[1]) for v, h in final.items()]
    count = 0
    for a, (t, hits) in paths.items():
        u, s = encode(a)[0], encode(t)[1]  # u is exponent of w_a, not w_a/16
        for h, x, y in pts:
            # Compare the actual leading monomials after clearing denominators.
            # With U=w_a/16, the positive term 4Ux has coefficient 1/4.
            # In ellipse and ball the negative terms x^2, 4U^2(y-s)^2
            # or 8U^2(y-s)^2 have the indicated coefficients below.
            diff = next((v for v in sorted(y.keys() | s.keys())
                         if y.get(v, 0) != s.get(v, 0)), None)
            for weight in (4, 8):
                exps = {x+u: 64}
                exps[2*x] = exps.get(2*x, 0)-256
                if diff is not None:
                    key = 2*(u+diff)
                    exps[key] = exps.get(key, 0)-weight*(y.get(diff, 0)-s.get(diff, 0))**2
                lead = exps[min(exps)]
                assert lead
                assert (lead > 0) == (h in hits)
                count += 1
    return count


if __name__ == "__main__":
    words = list(product(*map(range, RADICES)))
    rounds = list(table(words))
    paths = walk(words, rounds)
    signs = test_geometry(paths, words, rounds[-1][1])
    print(f"{len(paths)} paths, {sum(mark(h) for _, row in paths.values() for h in row)} hits, "
          f"{signs} strict signs including empty positions")
