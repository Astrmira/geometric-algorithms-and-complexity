"""用左右两个观察点的相反角序给中间点划分交换组。"""

from fractions import Fraction
from itertools import combinations, product
from math import comb
from collections import Counter
from thin_cut import family
from cube import build
from balanced_split import order, sizes
from exchange import leaf, label
from verify_shortcuts import area, require
from slender import profile, assemble


def controls(d):
    # 固定点与一个变动点的比较，只需在端点或切线处核对。
    if d == 0:
        fixed = [(0, 0), (3, 3), (4, 1), (5, 6), (6, 0)]
        for u, v in combinations(fixed, 2):
            require(area(u, v, (1, 46)) * area(u, v, (2, 29)) > 0)
            # 弦高至多四分之一。
            require(4 * min(abs(area(u, v, (1, 46))), abs(area(u, v, (2, 29)))) > abs(v[0] - u[0]))
        for x, y in fixed:
            h = [y - (46 - 16 * s - s * s) + (16 + 2 * s) * (x - 1 - s) for s in (0, 1)]
            require(h[0] * h[1] > 0)
    else:
        fixed = [(0, 0), (3, 52), (6, 15), (7, 1), (10, 26), (18, 0)]
        for u, v in combinations(fixed, 2):
            require(abs(area(u, v, (5, 43))) >= 6)
            require(abs(u[1] - v[1]) + 24 * abs(u[0] - v[0]) < 600)
        for x, y in fixed:
            require(abs(y - 43 + 24 * (x - 5)) >= 4)
            require(24 + 2 * abs(x - 5) + 24 < 400)


def table(L, d):
    P, _, _ = family(L, d)
    H = profile(P)[-1]
    s = L + 1
    r = s + 1
    t = s + 2
    q = s + 3
    require(all(H[i, j] == j - i + 1 for i, j in combinations(range(s + 1), 2)))
    require(all(H[i, j] == j - i + 1 for i, j in combinations(range(s, q + 1), 2)))
    require((H[0, r], H[0, t], H[0, q]) == (3 + d, 4, 3))
    for i in range(1, s):
        require((H[i, r], H[i, t], H[i, q]) == (3, 4 - int(d and i == 1), 4))


def check(L, d):
    P, a, b = family(L, d)
    k = L + 3
    n = k - 1
    Q = [tuple(build(k, x, y, 0)) for x, y in zip(a, b)]
    pieces = assemble(P, Q)
    Z = sum(pieces, [])
    A = {p: z for p, z in zip(Q[0], pieces[0])}
    B = {p: z for p, z in zip(Q[-1], pieces[-1])}
    D = {A[p]: v for p, v in label(order(Q[0]), n, 0, a[0]).items()}
    D.update({B[p]: v for p, v in label(order(Q[-1]), n, n - b[-1], n).items()})
    M = sum(pieces[1:-1], [])
    # 保留中心本身为局部原点。
    left = A[(0, 0)]
    right = B[(0, 0)]
    require(all(area(left, x, y) * area(x, y, right) < 0 for x, y in combinations(M, 2)))

    def image(z):
        x, y = z[0] - left[0], z[1] - left[1]
        return Fraction(y, x), Fraction(-1, x)

    back = {image(z): z for z in M}
    C = tuple(sorted(back))
    i = a[0] + 1
    require(sizes(C)[1:] == (i, n - i))
    D.update({back[p]: v for p, v in leaf(C, n, i).items()})
    count = Counter(D.values())
    require(set(Z) == set(D) and len(D) == 2**n - d)
    require(all(count[j, c] <= comb(n - 1, j) for j, c in product(range(n), range(2))))
    for e in product((0, 1), repeat=n):
        S = [p for p in Z if e[D[p][0]] == D[p][1]]
        require(sizes(S)[0] <= n and 2 ** (n - 1) - d <= len(S) <= 2 ** (n - 1))


if __name__ == "__main__":
    for d in (0, 1):
        controls(d)
        for L in range(2, 17):
            table(L, d)
        for L in range(2, 5):
            check(L, d)
    print("两族的转向比较与端点表通过，展开后独立交换核到 64 点")
