"""分别枚举交替多边形的非交叉弦和有向树，核对每个周长下的匹配计数。"""

from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, product


def chord_diagrams(n):
    candidates = [(i, j) for i, j in combinations(range(n), 2)
                  if 1 < j - i < n-1 and (i-j) % 2]

    def visit(start, chosen):
        yield chosen
        for k in range(start, len(candidates)):
            a, b = candidates[k]
            if any(i < a < j < b for i, j in chosen):
                continue
            yield from visit(k+1, chosen + ((a, b),))

    yield from visit(0, ())


def matching_count(n, chords):
    adj = [0]*n
    for i, j in list(chords) + [(i, (i+1) % n) for i in range(n)]:
        adj[i] |= 1 << j
        adj[j] |= 1 << i

    @lru_cache(None)
    def count(mask):
        if not mask:
            return 1
        i = (mask & -mask).bit_length()-1
        rest = mask ^ (1 << i)
        candidates = adj[i] & rest
        ways = 0
        while candidates:
            bit = candidates & -candidates
            candidates ^= bit
            ways += count(rest ^ bit)
        return ways

    return count((1 << n)-1)


def trees(b):
    for code in product(range(b+1), repeat=b-1):
        free = set(range(b+1))
        edges = []
        for i, head in enumerate(code):
            leaf = min(free - set(code[i:]))
            free.remove(leaf)
            edges.append((leaf, head))
        yield edges + [tuple(sorted(free))]


def oriented_spectra(limit):
    values = defaultdict(set)
    number = 0
    for b in range(1, limit-1):
        # 每条有向边将若干位串排除。用一个整数保存全部允许的二进制赋值。
        all_bits = (1 << (1 << (b+1))) - 1
        on = [sum(1 << k for k in range(1 << (b+1)) if k & (1 << i)) for i in range(b+1)]
        for tree in trees(b):
            degree = Counter(x for row in tree for x in row)
            for flags in product(range(2), repeat=b):
                number += 1
                ways = all_bits
                incoming = [0]*(b+1)
                for (u, v), flag in zip(tree, flags):
                    if flag:
                        u, v = v, u
                    incoming[v] += 1
                    ways &= ~on[u] | on[v]
                perimeter = sum(max(4-degree[i], abs(degree[i]-2*incoming[i])) for i in range(b+1))
                assert perimeter % 2 == 0
                for r in range(max(3, perimeter//2), limit+1):
                    values[r, b].add(ways.bit_count())
    return number, values


def verify_anchor_paths():
    for k in range(3, 81):
        # 首轮用圆周端点交替闭包，再计算闭包中真正缺失的需求。
        shifts = {(k-1)//2}
        d = 2*((k-1)//2)+1
        for j in range(1, k):
            if (0 < 2*j < d) != (0 < (d+2*j) % (2*k) < d):
                shifts.add(((k-1)//2 + j) % k)
        assert shifts == set(range(k)) if k % 2 else shifts == set(range(k-1))
        if not k % 2:
            assert {1, k-2} <= shifts and 0 < 2 < 3 < 2*k-1
    print("交替边界上的代表路径已核对到每色八十组")


def verify():
    limit = 7
    number, expected = oriented_spectra(limit)
    tally = 0
    actual = defaultdict(set)
    fib = [0, 1]
    for _ in range(limit):
        fib.append(fib[-1]+fib[-2])
    for r in range(3, limit+1):
        for chords in chord_diagrams(2*r):
            tally += 1
            ways = matching_count(2*r, chords)
            b = len(chords)
            if not b:
                assert ways == 2
                continue
            assert b+2 <= ways <= 2**b+1
            actual[r, b].add(ways)
        assert max(max(actual[r, b]) for b in range(1, r-1)) == fib[r+1]
    assert actual == expected
    assert set.union(*(actual[7, b] for b in range(1, 6))) | {2} == set(range(2, 20)) | {21}
    print("有向标号树、非交叉弦图、周长与弦数分组数", number, tally, len(actual))
    print("十四点圆周可达的最大匹配数为二十一，二十不可达")


if __name__ == "__main__":
    verify_anchor_paths()
    verify()
