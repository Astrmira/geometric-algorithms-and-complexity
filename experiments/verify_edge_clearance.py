"""笔记 247。用有理数核验二进分组、真实支撑选择和逐段相对净空。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from math import isqrt
from random import Random

from verify_local_cuttings import check


def power(k):
    return F(2) ** k


def level(x):
    k = x.numerator.bit_length() - x.denominator.bit_length()
    return k if power(k) <= x else k-1


def boundary(x, shift, k):
    return (x / power(k) - shift * (-1 if k % 2 else 1)) // 1


def branch(a, b):
    # 先找一套能把两个点包含在同一格内的分划，再向下找到分岔。
    left, right = sorted((a, b))
    width = right-left
    k = level(4*width)
    if power(k) < 4*width:
        k += 1
    for shift in (F(0), F(1, 3)):
        if boundary(left, shift, k) != boundary(right, shift, k):
            continue
        while boundary(left, shift, k-1) == boundary(right, shift, k-1):
            k -= 1
        check(width < power(k) <= 8*width, "分岔尺度失配")
        return shift, k, boundary(left, shift, k)
    raise ArithmeticError("两套格均分开点对")


def value(line, x):
    return line[0]*x+line[1]


def diagram(lines, a, b):
    # 同斜率只留截距最小者。按支撑斜率递减构造下包络。
    chain = []
    for u in sorted(set(lines), key=lambda line: (-line[0], line[1])):
        if chain and chain[-1][0][0] == u[0]:
            continue
        while chain:
            w, start = chain[-1]
            x = (u[1]-w[1])/(w[0]-u[0])
            if start is None or x > start:
                break
            chain.pop()
        chain.append((u, x if chain else None))
    ans = []
    for j, (u, x) in enumerate(chain):
        left = a if x is None else max(a, x)
        right = b if j+1 == len(chain) else min(b, chain[j+1][1])
        if left < right:
            ans.append((left, right, u))
    return ans


def support(group, q, stats):
    # 每条归一化直线关联一条未换元的原始直线。
    lookup = dict(group)
    c = min(min(value(v, F(0)), value(v, F(1))) for v in lookup)
    check(c > 0, "归一化后失去正性")
    for v in lookup:
        h = [value(v, x) for x in (F(0), F(1))]
        check(max(h) <= 2*min(h), "归一化后相差超过两倍")
    hull = diagram(lookup, F(0), F(1))
    prev = None
    cuts = {F(j, q) for j in range(q+1)}
    for lo, _, u in hull:
        cell = ((u[0]+2*c)*q) // (4*c)
        if prev is not None and prev != cell:
            cuts.add(lo)
        prev = cell
    stats["归一化组"] += 1
    check(len(cuts) <= 2*q+2, "切分数量失配")
    return {lookup[u] for x in sorted(cuts)[:-1] for lo, hi, u in hull if lo <= x < hi}


def select(lines, a, b, q, charges, stats):
    groups, zeros = defaultdict(list), defaultdict(list)
    ans = set()
    h = b-a
    for line in lines:
        slope, offset = line
        if slope == 0:
            zeros[0].append(line)
            continue
        m = abs(slope)
        sign = 1 if slope > 0 else -1
        start = a if sign == 1 else b
        d = value(line, start)/m
        check(d >= 0, "有效函数取负")
        if not d:
            zeros[sign].append(line)
        elif d >= h:
            groups[sign, None].append(((m*h, m*d), line))
        else:
            k = level(d)
            groups[sign, k].append(((m*(power(k)-d), m*d), line))
    for sign, g in zeros.items():
        ans.add(min(g, key=lambda v: abs(v[0]) if sign else v[1]))
    for (sign, k), g in groups.items():
        if k is not None:
            m, c = g[0][1]
            node = branch(-c/m, a if sign == 1 else b)
            charges[(sign, node)] += 1
        ans.update(support(g, q, stats))
    stats["非空组"] += len(groups)+len(zeros)
    stats["真实支撑"] += len(ans)
    return ans


def verify(segments, eps, stats):
    q = isqrt(int(4/eps))
    if q*q*eps < 4:
        q += 1
    ends = sorted({x for a, b, _ in segments for x in (a, b)})
    pts = set(ends) | {-c/m for a, b, (m, c) in segments if m}
    charges = Counter()
    for a, b in zip(ends, ends[1:]):
        lines = [v for l, r, v in segments if l <= a and r >= b]
        if not lines:
            continue
        selected = select(lines, a, b, q, charges, stats)
        stats["原子区间"] += 1
        hull = diagram(lines, a, b)
        reduced = diagram(selected, a, b)
        check(reduced[0][0] == a and reduced[-1][1] == b, "简化包络缺口")
        for lo, hi, u in reduced:
            y = min(value(v, lo) for v in lines)
            z = min(value(v, hi) for v in lines)
            # 在两份包络共同分割的全部端点核对，开区间由仿射性得到。
            for l, r, v in hull:
                if hi < l or r < lo:
                    continue
                for x in {max(l, lo), min(r, hi)}:
                    h = value(v, x)
                    g = ((hi-x)*y+(x-lo)*z)/(hi-lo)
                    check(h == min(value(w, x) for w in lines), "原包络计算有误")
                    check((1-eps)*h <= g <= h <= value(u, x) <= (1+eps)*h,
                          "相对净空或真实支撑超过允许误差")
                    stats["共同端点"] += 1
        stats["省去的折点"] += len(hull)-len(reduced)
    for sign in (1, -1):
        count = sum(1 for s, node in charges if s == sign)
        check(count <= 2*(len(pts)-1), "分岔节点超过点数界")
    check(max(charges.values(), default=0) <= 40, "某一分岔格重复过多")
    stats["分岔计费"] += sum(charges.values())


def main():
    rng = Random(247)
    stats = Counter()
    for trial in range(64):
        xs = sorted({F(0), F(1), F(-1)} | {
            F(rng.randrange(-512, 513), 17)*power(rng.randrange(-9, 10)) for _ in range(16)})
        lines = []
        for _ in range(24):
            a, b = sorted(rng.sample(xs, 2))
            left = F(rng.randrange(20))*power(rng.randrange(-12, 13))
            right = F(rng.randrange(20))*power(rng.randrange(-12, 13))
            m = (right-left)/(b-a)
            lines.append((a, b, (m, left-m*a)))
        lines.append((xs[0], xs[-1], (F(0), F(1000))))
        verify(lines, [F(1, 2), F(1, 4), F(1, 16)][trial % 3], stats)
    # 这些包络在一个原子区间内有许多折点，强制检查真正删去的支撑。
    for n in (8, 32, 64, 128):
        for scale in (F(1), power(-80), power(70)):
            lines = [(F(0), F(1), (scale*(1-F(2*i, n)), scale*(2+F(i*i, n*n))))
                     for i in range(n+1)]
            verify(lines, F(1, 8), stats)
    check(stats["省去的折点"] > 0, "未覆盖支撑数量严格下降的样例")
    print("原边净空的有理数核验通过")
    for label, total in stats.items():
        print(f"{label} {total:,}")


if __name__ == "__main__":
    main()
