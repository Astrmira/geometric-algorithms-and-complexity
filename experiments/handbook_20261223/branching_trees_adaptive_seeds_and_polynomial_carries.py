"""核验恢复树、激活次序、有理重建和取模后的多项式读数。"""

from fractions import Fraction as Q
from itertools import product
from math import comb, prod
from random import Random


def tree_exponent(branches, cost):
    return sum((Q(cost, prod(branches[:j])) for j in range(len(branches))), Q(0))


def verify_masks(branches, cost):
    # 只记录指定叶数、子树根是否涂黑和能计到的最少入边数。
    minima = {(0, False): 0, (1, True): 1}
    for height, arity in enumerate(branches, 1):
        partial = {(0, 0): 0}
        for _ in range(arity):
            out = {}
            for (count, black), v in partial.items():
                for (take, mark), w in minima.items():
                    key = (count + take, black + int(mark))
                    out[key] = min(out.get(key, 10**20), v + w)
            partial = out
        minima = {}
        for (count, black), v in partial.items():
            key = (count, black >= 2)
            charge = int(black > 0 and height < len(branches))
            minima[key] = min(minima.get(key, 10**20), v + charge)
    gamma = tree_exponent(branches, cost)
    k = prod(branches)
    for (count, black), v in minima.items():
        assert cost * v >= gamma * count
    assert cost * minima[k, True] == gamma * k
    return len(minima)


def check_thresholds():
    cases = 0
    for branches in ((2,), (3, 4, 2), (5, 2, 3, 4), (2, 7, 2), (3, 2, 4, 3, 2)):
        cases += verify_masks(branches, 1)
    for q in range(2, 9):
        for r in range(1, q + 1):
            alpha = Q(q * (r + 1), q * r - 1)
            assert r * (alpha - 1) <= alpha
            assert q - (q - 1) * alpha <= 0
            assert q * (r + 1) - (q * r - 1) * alpha == 0
            prev = 0
            for t in range(1, 7):
                branches, cost = ((q,) * t, 2) if r == 1 else ((r, q) * t, 1)
                gamma = tree_exponent(branches, cost)
                assert gamma == alpha * (1 - Q(1, (q * r) ** t))
                assert q * (r * (gamma - 1) - 1) == prev
                if prod(branches) <= 120:
                    cases += verify_masks(branches, cost)
                prev = gamma
    return cases


def check_activation():
    # 穷举三乘四的二部图，已用过的中间顶点允许再次使用。
    cases = 0
    for bits in range(1 << 12):
        rows = [{i for i in range(3) if bits >> (3 * j + i) & 1} for j in range(4)]
        points = [{j for j in range(4) if i in rows[j]} for i in range(3)]
        for q, r in ((2, 1), (3, 1), (2, 2)):
            for mask in range(1, 16):
                initial = {j for j in range(4) if mask >> j & 1}
                active = initial.copy()
                used, edges = set(), set()
                while True:
                    visible = {i for i in range(3) if len(points[i] & active) >= r}
                    new = {j for j in range(4) if len(rows[j] & visible) >= q} - active
                    if not new:
                        break
                    for j in sorted(new):
                        for i in sorted(rows[j] & visible)[:q]:
                            edges.add((i, j))
                            if i not in used:
                                used.add(i)
                                for old in sorted(points[i] & active)[:r]:
                                    edges.add((i, old))
                    active.update(new)
                    assert len(edges) == q * len(active - initial) + r * len(used)
                    assert len(used) <= q * len(active - initial)
                    cases += 1
    return cases


def interpolate(nodes, x):
    return [prod((x - b) / (a - b) for b in nodes if a != b) for a in nodes]


def check_rational():
    rng = Random(2414)
    cases = 0
    for d in range(1, 7):
        for _ in range(15):
            xs = [Q(x, 17) for x in rng.sample(range(-60, 60), d + 2)]
            anchors, x = xs[:-1], xs[-1]
            row = interpolate(anchors, x)
            assert all(sum(v * a**h for a, v in zip(anchors, row)) == x**h
                       for h in range(d + 1))
            # 两步读数，先在种子行上取值，再用新行的锚点插值。
            polys = [[Q(rng.randint(-7, 8), 3) for _ in range(d + 1)] for _ in anchors]
            values = [sum(c * a**h for h, c in enumerate(cs))
                      for a, cs in zip(anchors, polys)]
            c = sum(v * y for v, y in zip(row, values))
            assert c == sum(v * z * a**h for a, v, cs in zip(anchors, row, polys)
                            for h, z in enumerate(cs))
            # 在两个原始横向端点独立取模，再核对每一面旗的公分母。
            k = 3
            raw = [[Q(rng.randint(-200, 200), 13) for _ in range(k)] for _ in range(2)]
            den = xs[1] - xs[0]
            exps = [e for e in product(range(d + 1), repeat=k) if sum(e) == d]
            coeff = {e: rng.randint(-4, 4) for e in exps}

            def hasse(w, j):
                return sum(t * prod(comb(a, b) * v ** (a - b)
                                    for a, b, v in zip(e, j, w))
                           for e, t in coeff.items() if all(a >= b for a, b in zip(e, j)))

            terms = {(0,) * k}
            for e in exps:
                terms.update(product(*(range(a + 1) for a in e)))
            corrected = []
            for s in xs:
                u = (s - xs[0]) / den
                z = [(1 - u) * a + u * b for a, b in zip(*raw)]
                frac = [a % 1 for a in z]
                shift = [(1 - u) * (a % 1) + u * (b % 1) for a, b in zip(*raw)]
                carry = [a - b for a, b in zip(frac, shift)]
                assert all(u.denominator % a.denominator == 0 for a in carry)
                via = sum(hasse(frac, j) * prod((-v) ** b for v, b in zip(carry, j))
                          for j in terms)
                assert via == hasse(shift, (0,) * k)
                corrected.append(via)
            assert sum(v * y for v, y in zip(row, corrected)) == corrected[-1]
            cases += 1
    return cases


if __name__ == "__main__":
    masks = check_thresholds()
    count = check_activation()
    algebra = check_rational()
    print(f"恢复树末状态 {masks} 组，重复激活记录 {count} 份，有理插值与进位 {algebra} 组，全部通过。")
