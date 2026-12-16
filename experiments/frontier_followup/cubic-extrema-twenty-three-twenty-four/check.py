"""Exact, dependency-free acceptance. Polynomials are ascending internally."""
from fractions import Fraction as Q
from itertools import combinations, groupby
from collections import Counter
from pathlib import Path
import json


def evaluate(f, x):
    v = 0
    for a in reversed(f):
        v = v*x+a
    return v


def remainder(p, q):
    p = p[:]
    while len(p) >= len(q):
        j = len(p)-len(q)
        c = p[-1]/q[-1]
        for i, a in enumerate(q):
            p[j+i] -= a*c
        while p and p[-1] == 0:
            p.pop()
    return p


def sturm(p):
    p = list(map(Q, p))
    s = [p, [a*i for i, a in enumerate(p) if i]]
    while len(s[-1]) > 1:
        q = remainder(*s[-2:])
        assert q, "repeated root"
        s.append([-a/abs(q[-1]) for a in q])
    return s


def variation(s, x):
    if x is None:
        signs = [q[-1] > 0 for q in s]
    elif x is Ellipsis:
        signs = [(q[-1] if len(q) % 2 else -q[-1]) > 0 for q in s]
    else:
        signs = [v > 0 for q in s if (v := evaluate(q, x))]
    return sum(a != b for a, b in zip(signs, signs[1:]))


def real_roots(p):
    assert len(p) == 4 and p[-1] != 0
    s = sturm(p)
    r = Q(2+max(abs(a)//abs(p[-1]) for a in p[:-1]))
    v0, v1 = variation(s, -r), variation(s, r)
    assert v0 == variation(s, Ellipsis) and v1 == variation(s, None)
    stack = [(-r, r, v0, v1)]  # neither end is a root
    while stack:
        a, b, va, vb = stack.pop()
        if va == vb:
            continue
        if va-vb == 1 and b-a < Q(1, 1 << 50):
            yield a, b
            continue
        m = (a+b)/2
        while evaluate(p, m) == 0:
            m = (a+m)/2
        vm = variation(s, m)
        assert va >= vm >= vb
        stack.append((m, b, vm, vb))
        stack.append((a, m, va, vm))


def ds3(w):
    assert all(a != b for a, b in zip(w, w[1:]))
    assert all(len(list(groupby(k for k in w if k in ij))) <= 4
               for ij in combinations(set(w), 2))


def winner(F, x):
    y = [evaluate(p, x) for p in F]
    maxy = max(y)
    assert y.count(maxy) == 1
    i = y.index(maxy)
    return chr(65+i), min(maxy-v for j, v in enumerate(y) if i != j)


def certify(W):
    n, expect = W['n'], W['word']
    assert len(expect) == W['runs'] and set(expect) == {chr(65+i) for i in range(n)}
    ds3(expect)
    T, t = W['time_den'], W['times']
    assert len(t) == len(expect) and T > 0 and W['coef_scale'] > 0
    assert all(a < b for a, b in zip(t, t[1:]))
    F = [list(reversed(p)) for p in W['coefficients']]
    assert len(F) == n and all(len(p) == 4 for p in F)
    for q, c in zip(t, expect):
        assert winner(F, Q(q, T))[0] == c
    RR = sorted(r for f, g in combinations(F, 2)
                for r in real_roots([a-b for a, b in zip(f, g)]))
    assert all(A[1] < B[0] for A, B in zip(RR, RR[1:]))
    x = [RR[0][0]-1]+[(A[1]+B[0])/2 for A, B in zip(RR, RR[1:])]+[RR[-1][1]+1]
    word = ''.join(k for k, _ in groupby(winner(F, q)[0] for q in x))
    assert word == expect
    losses = Counter(len(word)-len(list(groupby(c for c in word if c != k))) for k in set(word))
    centers = Counter(word[i] for i in range(1, len(word)-1) if word[i-1] == word[i+1])
    assert sum(losses[k]*k for k in losses) == len(word)+sum(centers.values())
    assert sum(centers.values()) <= 2*n-2
    print(n, f"{len(word)} runs; {len(RR)} isolated real pair roots; "
          f"{len(t)*(n-1)} strict sample comparisons; "
          f"{sum(v for k,v in losses.items() if k < 7)} deletion losses below 7")


if __name__ == "__main__":
    for W in json.loads(Path(__file__).with_name('WITNESSES.json').read_text())['cases']:
        certify(W)
    hi = 109  # prior independently replayable 22-label census
    for n in (23, 24, 25):
        hi = (n*hi+2*n-2)//(n-1)
        assert hi == {23: 115, 24: 122, 25: 129}[n]
        print(n, f"universal upper bound {hi}")
