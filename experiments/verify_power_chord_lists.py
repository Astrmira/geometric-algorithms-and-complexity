"""在每份固定名单的整个公共区间上核对笔记 511 的起终点候选。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations
from random import Random


def verify_table(rng, numerator, denominator, noisy):
    # 端点横坐标取有理数的整次幂，避免计算分数次幂时的浮点误差。
    q = Q(numerator, denominator)
    t_bound = 2 + abs(q - 2) + 1 / abs(q - 1) + 1 / abs(q)
    delta = 1 + 1 / t_bound
    sign = 1 if q * (q - 1) > 0 else -1

    def value(root):
        # 附加系数只检验仿射比较，未要求任意系数下所有端点来自同一凸图。
        factor = Q(rng.randint(10, 20), 10) if noisy else Q(1)
        return sign * root**numerator * factor

    pool = [Q(2) ** j * Q(100 + rng.randrange(100), 100) for j in rng.sample(range(-25, 26), 18)]
    chords = []
    for u, v in zip(pool[::2], pool[1::2]):
        u, v = sorted((u, v))
        a, b = u**denominator, v**denominator
        if b <= a * delta**2:
            continue
        y, z = value(u), value(v)
        m = (z - y) / (b - a)
        chords.append((a, b, m, y - m * a))

    answer = Counter(表=1)
    ends = sorted(x for a, b, _, _ in chords for x in (a, b))
    for l, r in zip(ends, ends[1:]):
        active = [c for c in chords if c[0] <= l and c[1] >= r]
        if not active:
            continue
        answer["非空名单"] += 1
        last = max(c[0] for c in active)
        first = min(c[1] for c in active)

        def selected(c):
            # 有理数比较的两侧都取相同的正整数次幂。
            gap = t_bound.numerator
            power = t_bound.denominator
            return (last / c[0])**power <= 4**gap or (c[1] / first)**power <= 4**gap

        lookup = [c for c in active if selected(c)]
        answer["排除的弦次"] += len(active) - len(lookup)
        assert lookup
        marks = {last, first, l, r}
        for (_, _, m, u), (_, _, h, v) in combinations(active, 2):
            if h == m:
                continue
            x = (u - v) / (h - m)
            if last < x < first:
                marks.add(x)
        ordered = sorted(marks)
        marks.update((u + v) / 2 for u, v in zip(ordered, ordered[1:]))
        for x in marks:
            answer["精确位置"] += 1
            if x < l or x > r:
                answer["原端点间隔外"] += 1
            h = min(m * x + v for _, _, m, v in active)
            for c in active:
                if c[2] * x + c[3] != h:
                    continue
                assert c in lookup
                # 笔记 514 要求指定的端满足比例条件，逐一检查并列获胜的弦。
                a, b = c[:2]
                if q > 1:
                    start = x < 2 * a
                elif q < 0:
                    start = x <= b / 2
                else:
                    start = a**numerator * b**(denominator - numerator) >= x**denominator
                ratio = last / a if start else b / first
                assert ratio**t_bound.denominator <= 4**t_bound.numerator
                answer["起点见证" if start else "终点见证"] += 1
    return answer


def main():
    rng = Random(513)
    total = Counter()
    for numerator, denominator in ((-2, 1), (-1, 2), (1, 2), (3, 4), (4, 3), (2, 1), (4, 1)):
        for noisy in (False, True):
            for _ in range(18):
                total += verify_table(rng, numerator, denominator, noisy)
    assert total["排除的弦次"] > 0 and total["原端点间隔外"] > 0
    print("长弦名单核对通过", dict(total))


if __name__ == "__main__":
    main()
