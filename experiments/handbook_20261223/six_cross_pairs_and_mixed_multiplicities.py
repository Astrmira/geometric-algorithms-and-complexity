"""逐项核验六交叉对的熵恒等式，并检查混合矩与有限群取等。"""
from collections import Counter
from fractions import Fraction as Q
from itertools import permutations, product
from math import log2, prod
from random import Random


def check_group(p, reps=24):
    rng = Random(2718+p)
    cases = 0
    for i in range(reps+1):
        # 各列依次是负号原位、三个正号原位、平移。
        data = [w for w in product(range(p), repeat=5) if not i or rng.randrange(11) < 1+i%10]
        if not data:
            continue
        masses = [1 if not i else rng.randrange(1, 33) for _ in data]
        n = sum(masses)
        slots = list(zip(*data))
        a, v = slots[0], slots[4]
        x = slots[1:4]
        y = [tuple((z-t) % p for z, t in zip(col, v)) for col in x]
        d = tuple((z-t) % p for z, t in zip(a, v))
        g = tuple((b+c+z-t) % p for b, c, z, t in zip(*x, v))
        f = tuple((b-t) % p for b, t in zip(g, d))
        z = [tuple((b-t) % p for b, t in zip(g, col)) for col in x]

        def ent(*cols):
            ct = Counter()
            for k, w in zip(zip(*cols), masses):
                ct[k] += w
            return log2(n)-sum(q*log2(q) for q in ct.values())/n

        def mi(s, t, *cond):
            return ent(*s, *cond)+ent(*t, *cond)-ent(*s, *t, *cond)-(ent(*cond) if cond else 0)

        def avg(fn):
            return sum(fn(j, k, l) for j, k, l in permutations(range(3)))/6

        jnt = ent(*x, v)
        val = ent(g)
        tx = avg(lambda j, k, l: ent(x[j]))
        tz = avg(lambda j, k, l: ent(z[j]))
        b = avg(lambda j, k, l: ent(x[j], y[k]))
        c = avg(lambda j, k, l: ent(x[j], y[k], y[l]))
        ell = avg(lambda j, k, l: ent(z[j], y[j]))
        t = avg(lambda j, k, l: ent(g, x[j]))
        gaps = (2*b-tx-c, b+ell-tz-c, 2*c-ell-jnt, tx+tz-t, (3*t-2*val-jnt)/3)
        assert min(gaps) > -1.e-10
        assert abs(3*b-2*val-4*(jnt-val)/3-sum(gaps)) < 1.e-10
        raw = [a]+x
        d0 = ent(*raw)-ent(f)
        h = ent(*raw, v)-ent(*raw)
        adjust = mi([d], raw, f)/3+mi([d], [g])/3+2*mi([d], x+[v])/3
        assert abs(ent(d)+1.5*b-ent(f)-h-2*d0/3-adjust-sum(gaps)/2) < 1.e-10
        for r in (0, Q(1, 3), Q(1, 2)):
            bound = (1-2*r)*ent(a)+2*r*ent(d)+r*sum(ent(xx) for xx in x)+(1-r)*sum(ent(yy) for yy in y)
            rhs = ent(f)+h+(1-2*r/3)*d0+2*r*mi([d], raw, f)/3
            rhs -= (1-2*r)*(ent(d, a)-ent(a))
            rhs += r*sum(mi([d], [xx]) for xx in x)+(1-r)*sum(mi([d], [yy]) for yy in y)
            rhs += 3*r*avg(lambda j, k, l: mi([x[j]], [y[k]], d))
            assert bound >= rhs-1.e-10
        # 保留两个条件熵和给定两列时的额外费用。
        joint = avg(lambda j, k, l: ent(d, x[l])-ent(x[l]) +
                    ent(d, x[j], x[k], y[l])-ent(x[j], x[k], y[l]))
        loss = mi([d], raw, f)+avg(lambda j, k, l: mi([v], raw, x[j], x[k]))
        assert 3*b+joint >= 2*ent(f)+d0+3*h+loss-1.e-10
        pairs = [len(set(zip(x[j], y[k]))) for j, k, _ in permutations(range(3))]
        counts = Counter(tuple(w[:4]) for w in data)
        outer = Counter()
        other = Counter()
        for (u, b0, c0, q), count in counts.items():
            outer[(b0+c0+q-u) % p] += count**1.5
            other[(b0+c0+q-u) % p] += count**3
        left = sum(w**(2/3) for w in outer.values())
        second = sum(w**.5 for w in other.values())
        right = len(set(d))*prod(pairs)**.25
        assert max(left, second) <= right+1.e-9
        if i == 0:
            assert abs(left-right) < 1.e-9
            assert abs(second-right) < 1.e-9
            fixed = [j for j in range(len(data)) if not d[j]]
            group = Counter(g[j] for j in fixed)
            sz = prod(len({(x[k][j], y[l][j]) for j in fixed})
                      for k, l, _ in permutations(range(3)))
            assert len(set(group.values())) == 1
            assert len(group)**12*next(iter(group.values()))**8 == sz**3
        cases += 1
    return cases


if __name__ == "__main__":
    total = sum(check_group(p) for p in (2, 3, 4, 5))
    print(f"用 {total} 张循环群表核对五项差额、两个条件熵和两端混合矩，整群在四种阶数上均取等。")
