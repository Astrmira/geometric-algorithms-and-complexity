"""复算型类的匹配、逐步秩计费、同行分段和有序仿射提升构造。"""

from collections import Counter
from fractions import Fraction as Q
from functools import lru_cache
from itertools import combinations, combinations_with_replacement, permutations, product
from math import prod
from random import Random


def matching_checks():
    # 将两种编码的重值独立保留，匹配时再同时消除。
    rng = Random(1510)
    records = 0
    for _ in range(24):
        letters = set()
        while len(letters) < 3:
            letters.add(tuple(rng.randrange(-2, 3) for _ in range(5)))
        data = sorted(letters)
        pairs = [(b+c+z-a, b+c+z-2*a+t) for a, b, c, z, t in data]
        adj = {}
        other = Counter()
        for word in set(permutations((0, 0, 0, 1, 1, 2))):
            left, right = zip(*(pairs[x] for x in word))
            adj.setdefault(left, []).append((right, word))
            other[right] += 1
        assert len(set(map(len, adj.values()))) == len(set(other.values())) == 1
        mates = {}

        def extend(u, seen):
            for v, word in adj[u]:
                if v in seen:
                    continue
                seen.add(v)
                if v not in mates or extend(mates[v][0], seen):
                    mates[v] = u, word
                    return True
            return False

        for u in adj:
            extend(u, set())
        assert len(mates) == min(len(adj), len(other))
        assert len({u for u, _ in mates.values()}) == len(mates)
        keys = set()
        for u, word in mates.values():
            for i, j in product([i for i, x in enumerate(word) if not x],
                                [i for i, x in enumerate(word) if x == 1]):
                key = []
                for k, x in enumerate(word):
                    a, b, c, z, _ = data[x]
                    v = int(k == i)-int(k == j)
                    key.append((a-v, b-v, c, z))
                    assert b-v+c+z-(a-v) == u[k]
                assert tuple(key) not in keys
                keys.add(tuple(key))
        assert len(keys) == 6*len(mates)
        records += len(mates)
    return records


def rank(rows):
    # 用精确有理消元，列数很大时优先选稀疏列。
    pivots = {}
    for row in rows:
        v = dict((j, Q(x)) for j, x in enumerate(row) if x)
        while v:
            i = min(v)
            if i not in pivots:
                pivots[i] = {j: x/v[i] for j, x in v.items()}
                break
            c = v[i]
            for j, x in pivots[i].items():
                v[j] = v.get(j, 0)-c*x
                if not v[j]:
                    v.pop(j)
    return len(pivots)


def rank_checks():
    rng = Random(1511)
    checks = failures = 0
    n = 7
    for case in range(6):
        ys = [(1, u % 3, rng.randrange(2), rng.randrange(3), rng.randrange(5))
              for u in range(n)]
        weights = [rng.randrange(1, 8) for _ in ys]
        if case == 0:
            ys = [(1, u % 2, (u//2) % 2, u % 2, u % 2) for u in range(n)]
            weights = [1, 1, 1, 2, 1, 1, 1]
        total = sum(weights)

        def mass(ids):
            return Q(sum(weights[v] for v in ids), total)

        @lru_cache(None)
        def ev(i, d, u):
            return tuple(prod(ys[u][k] for k in powers)
                         for powers in combinations_with_replacement(range(i+2), d))

        sets = [frozenset(u for u in range(n) if mask >> u & 1)
                for mask in range(1 << n)]
        memo = {}
        for j, i in product(range(5), range(4)):
            ratio = 2 if case else 3
            lam = Q(ratio**j, 2)
            # 此处只对七个标号的所有子集枚举。
            costs = {s: rank(ev(i, j+1, u) for u in s)-lam*mass(s) for s in sets}
            best = min(costs.values())
            big = frozenset().union(*(s for s, val in costs.items() if val == best))
            assert costs[big] == best
            memo[i, j] = big, best
            if not i:
                continue
            old, before = memo[i-1, j]
            assert big <= old and best >= before
            if not j:
                continue
            base = memo[i-1, j-1][0]
            matrix = [ev(i-1, j+1, u)+tuple(ys[u][i+1]*x for x in ev(i-1, j, u))
                      for u in big]
            r = rank(matrix)
            bad = set()
            for u in big-base:
                # 新行属于行张成空间，当且仅当所有关系的分母在该标号处消失。
                test = (0,)*len(ev(i-1, j+1, u))+ev(i-1, j, u)
                if rank([*matrix, test]) == r:
                    bad.add(u)
            gain = rank(ev(i, j+1, u) for u in big)-rank(ev(i-1, j+1, u) for u in big)
            assert best-before >= gain >= rank(ev(i-1, j, u) for u in bad)
            assert best-before >= lam*mass(bad)/ratio
            checks += 1
            failures += len(bad)
    assert failures > 0
    return checks, failures


def refinement_checks():
    rng = Random(1512)
    count = 0
    for _ in range(500):
        # 只模拟公共前缀。不同标号在下一层可以有任意不同的跳变。
        n = 57
        labels = set(range(n))
        d = 2
        limit = rng.randrange(1, 33)
        jumps = set(rng.sample(range(1, limit+1), rng.randrange(min(limit, 4)+1)))
        failed = {}
        roots = []

        def prepare(a, b, parent_ok):
            if a > limit:
                return
            ok = b <= limit and not any(a <= x <= b for x in jumps)
            if ok and not parent_ok:
                roots.append((a, b))
            if ok:
                failed[a, b] = labels if rng.randrange(3) else set(
                    rng.sample(range(n), rng.randrange(d+1)))
            if a < b:
                m = (a+b)//2
                prepare(a, m, ok)
                prepare(m+1, b, ok)

        prepare(1, 32, False)
        assert len(roots) <= 12*(len(jumps)+1)
        removed, shared = set(), set()
        splits = 0

        def common(a, b):
            nonlocal splits
            f = failed[a, b]
            if len(f) <= d:
                removed.update(f)
            elif a == b:
                shared.add(a)
            else:
                splits += 1
                m = (a+b)//2
                common(a, m)
                common(m+1, b)

        for a, b in roots:
            common(a, b)
        assert len(removed) <= (len(roots)+2*splits)*d
        for u in labels-removed:
            local = set()

            def own(a, b):
                if u not in failed[a, b]:
                    return
                if a == b:
                    local.add(a)
                else:
                    m = (a+b)//2
                    own(a, m)
                    own(m+1, b)

            for a, b in roots:
                own(a, b)
            assert local <= shared
            assert splits+len(shared) <= sum(u in f for f in failed.values())
            count += 1
    return count


def direction_checks():
    count = 0
    for a in range(1, 11):
        axes = list(range(a))
        vectors = {(1,)+(0,)*a}
        for i, j in combinations_with_replacement([-1]+axes, 2):
            vectors.add((1,)+tuple(int(i == k)+int(j == k) for k in axes))
        size = (a+1)*(a+2)//2
        assert rank(tuple(p*q for p, q in combinations_with_replacement(v, 2))
                    for v in vectors) == len(vectors) == size
        for q in (4, 7, 16, 29):
            m = 7*q
            for v in vectors:
                covered = prod(m-b*(q-1) for b in v[1:])
                assert covered >= m**(a-1)*(m-4*q)
                count += 1
    return count


if __name__ == "__main__":
    print("型类匹配保留的记录数", matching_checks())
    print("秩增量与无效成员次数", rank_checks())
    print("同行共同细分后保留的标号数", refinement_checks())
    print("二次型方向基与逐方向的覆盖数", direction_checks())
