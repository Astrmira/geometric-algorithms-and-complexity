"""笔记 1216–1218。核验一次删重、逐层借位、总跨度和顶位双码。"""
from collections import Counter
from itertools import combinations, product
from random import Random


def make_layer(n, length, i, depth, prior, rnd):
    choices = range(1, n+1) if length is None else [length]
    subsets = [s for d in choices for s in combinations(range(n), d)]
    y = sum(map(len, subsets))
    v = n*n
    c = 256*min(i, depth+1-i)**2
    p = c*prior*y
    weights = [rnd.randrange(p//2, p) for _ in range(n)]
    base, ends = set(), set()
    records, borrowed = [], 0
    for subset in subsets:
        raw = sum(weights[r] for r in subset) % p
        for r in subset:
            x = weights[r]
            remainder = (raw-x) % p
            assert (sum(weights[j] for j in subset if j != r) % p) == remainder
            borrow = int(raw < x)
            assert raw-x == remainder-p*borrow
            borrowed += borrow
            for z in range(v):
                base.add(raw+p*z)
                records.append(x+raw+p*z)
            # 固定一对最高位差，核对全部可能的有符号剩余指数。
            for diff in range(1-n, v):
                ends.add(raw-x+p*diff)
    assert len(records) == y*v and max(records) < 2*p*v
    if length is None:
        assert len(base | ends) <= 2**n*(v+n)
    else:
        low = {s[:j]+s[j+1:] for s in subsets for j in range(len(s))}
        assert len(ends) <= len(low)*(v+n)
        assert len(base) <= len(subsets)*v
    return p, v, records, borrowed, y


def complete_cases():
    cases = [(8, None), (10, 3), (11, 4), (9, None)]
    stats = []
    for n, length in cases:
        p, v, records, borrowed, y = make_layer(n, length, 1, 1, 1, Random(100+n))
        multiplicity = Counter(records)
        kept = sum(c == 1 for c in multiplicity.values())
        assert n >= 8 and y >= 256 and 0 < borrowed < y
        assert 2*kept >= len(records)
        assert p*v == 256*len(records)
        stats.append((n, len(records), kept, borrowed))
    return stats


def small_product(seed):
    """降参全枚举，含前后同时存在的最后差异层及先后两种标记。"""
    rnd = Random(seed)
    prior, mod = 1, 1
    lists, offsets = [], [0]
    for i, (n, size) in enumerate([(3, None), (3, 1), (2, None)], 1):
        p, v, records, _, y = make_layer(n, size, i, 3, prior, rnd)
        if i > 1:
            assert p > max(offsets)
        offsets = [a+p*u for a in offsets for u in range(n)]
        assert len(offsets) == len(set(offsets))
        lists.append(records)
        prior *= y*v
        mod = p*v
    multiplicity = Counter(sum(terms) for terms in product(*lists))
    kept = [value for value, count in multiplicity.items() if count == 1]
    assert len(kept)*2 >= prior and 0 <= min(kept) <= max(kept) < 3*mod
    assert mod == prior*256
    # 用非连续的真实幸存记录核验顶位，最高差异可跨越顶位的奇进制。
    stride, odd = 16*mod, 5
    seen = [set(), set()]
    carry = 0
    for a, b, c, key in product(range(odd), range(odd), range(odd), kept[:64]):
        for mode in (1, 2):
            top = mode*a+odd*b+odd*odd*c
            code = key+stride*top
            carry += top >= odd**3
            assert code not in seen[mode-1]
            seen[mode-1].add(code)
            d = (top*pow(mode, -1, odd)) % odd
            assert d == a and (top-mode*d)//odd == b+odd*c
    assert carry > 0
    return prior, prior-len(kept), carry


def across_depth():
    """在非降参的完整层长上检验跨度放缩、尾部网格和双向预算。"""
    count = 0
    for depth in range(1, 26):
        prior, span, tail = 1, 1, 0
        for i in range(1, depth+1):
            n = 8+(depth+i) % 11
            y, v = n*(1 << (n-1)), n*n
            p = 256*min(i, depth+1-i)**2*prior*y
            assert p >= 64*span and 8*tail < p
            tail += p*v
            span, prior = p*v, prior*y*v
            assert span.bit_length()-prior.bit_length() >= 8
            count += 1
        assert span == 256*prior and 2*tail < 3*span
    return count


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("层长、全部记录、一次删重后记录、发生借位的标记对", complete_cases())
    results = [small_product(i) for i in range(16)]
    assert sum(v[1] for v in results) > 0
    print("降参拼接检查的记录、同时删去的记录与最高进位", tuple(map(sum, zip(*results))))
    print("完整参数检查的跨度层数", across_depth())


if __name__ == "__main__":
    main()
