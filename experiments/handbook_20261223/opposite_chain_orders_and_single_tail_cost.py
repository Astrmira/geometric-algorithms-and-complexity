"""核对外推候选数、分段两种读序以及临界增长时的余量。"""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import log
from random import Random


def check_candidates():
    hits = 0
    for k, inner in ((1, 5), (2, 4), (4, 3)):
        allowed = defaultdict(set)
        by_code = defaultdict(set)
        for p, i, b, t, z in product(range(2), range(7), range(8), range(inner), range(k)):
            if (i+2*t+z+3*b+p) % 5 > 1:
                continue
            w = b + i*i + z**2
            code = w + i*i + 3**t + z**2
            allowed[p, w].add(i)
            by_code[p, code].add((w, i))
        copies = max(map(len, by_code.values()))
        for p, c, z0, v, z in product(range(2), range(7), range(k), range(60), range(k)):
            base = v+c*c+z0**2-z**2
            lifted = set()
            for t1, z1 in product(range(inner), range(k)):
                lifted.update(by_code[p, base+3**t1+z1**2])
            tests = {(base-i*i, i) for i in range(7) if i in allowed[p, base-i*i]}
            assert tests <= lifted and len(lifted) <= copies*inner*k
            hits += len(tests)
    print(f"两端见证分开计数，通过的原位候选共 {hits} 次。")


def check_chain(rng):
    g = 5
    # 使用非均匀权和依高层变化的选列，避免把条件独立误当成恒等式。
    rows = []
    for labels in product(range(2), repeat=g):
        u = sum((7**i)*a for i, a in enumerate(labels))
        schedule = tuple((i+sum(labels[i+1:])) % 3 for i in range(g))
        for y in product(range(2), repeat=3):
            if not rng.randrange(3):
                continue
            ys = tuple(7**(g+j)*y[j] for j in range(3))
            xs = tuple(u+t for t in ys)
            rows.append((labels, schedule, ys, xs, rng.randrange(1, 12)))
    weights = [row[4] for row in rows]
    mass = sum(weights)
    def h(*cols):
        data = Counter()
        for key, w in zip(zip(*cols), weights):
            data[key] += w
        return log(mass)-sum(x*log(x) for x in data.values())/mass
    def mi(a, b, cond):
        return h(a, cond)+h(b, cond)-h(cond)-h(a, b, cond)
    def close(a, b):
        assert abs(a-b) < 1e-10, (a, b)
    def joined(*cols):
        return list(zip(*cols))
    def part(l, u):
        return [row[0][l:u] for row in rows]
    ys, xs = [row[2] for row in rows], [row[3] for row in rows]
    sig = [row[1] for row in rows]
    ycols, xcols = list(zip(*ys)), list(zip(*xs))
    j = part(0, g)
    all_data = joined(ys, sig)
    tstar = sum(h(v, j) for v in ycols)-2*h(j)-h(j, ys)
    vtotal = sum(h(part(i, i+1)) for i in range(g))-h(j)
    r = 0.35330824575019
    d = (1-2*r)*h(j)+r*sum(map(h, xcols))+(1-r)*sum(map(h, ycols))-h(j, ys)
    credit = []
    error = 0
    for i in range(g):
        p = part(i+1, g)
        label = part(i, i+1)
        chosen = [row[3][row[1][i]] for row in rows]
        credit.append(mi(label, chosen, p))
        error += sum(h(label, x, p)-h(x, p) for x in xcols)-(h(label, chosen, p)-h(chosen, p))
    close(d+r*error, tstar+r*sum(credit)+(1-r)*sum(mi(j, col, part(0, 0)) for col in ycols))
    def potential(i):
        return r*tstar+r*sum(credit[:i])+(1-r)*mi(part(0, i), all_data, part(i, g))
    assert potential(g) <= d+r*error+(1-r)*(h(ys, sig)-h(ys))+1e-10
    for mask in range(1 << (g-1)):
        cuts = [0]+[i for i in range(1, g) if mask & (1 << (i-1))]+[g]
        sub = 0
        for lo, hi in zip(cuts, cuts[1:]):
            top = part(hi, g)
            forward = backward = cost = 0
            for i in range(lo, hi):
                label = part(i, i+1)
                forward += mi(label, part(i+1, hi), top)
                backward += mi(label, part(lo, i), top)
                cost += r*credit[i]+(1-r)*mi(label, all_data, joined(top, part(lo, i)))
            close(forward, backward)
            close(cost, potential(hi)-potential(lo))
            sub += forward
        assert sub <= vtotal+1e-10


def main():
    check_candidates()
    rng = Random(93258)
    for _ in range(4):
        check_chain(rng)
    print("四组非均匀表的全部 64 种分段逐项核对通过。")
    rho = Fraction(228, 100)
    assert 1+1/rho**2 < rho-1 < 2
    for lo in range(1, 20):
        for i in range(lo+2, lo+11):
            cost = sum(rho**t for t in range(lo, i))+2*sum(rho**t for t in range(lo))
            assert cost*100 < 94*rho**i
    print("倍率 2.28 时，段内跳过两层后的对数预算余量超过百分之六。")


if __name__ == "__main__":
    main()
