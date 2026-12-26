"""独立核对恰一约束的连通化、三度覆盖的短圈和循环移位的行列式。"""
from collections import Counter, deque
from itertools import permutations, product
from math import isqrt


def check_guards():
    states = 0
    for u, v, w, p in product(range(2), repeat=4):
        failed = sum(p+x+y != 1 for x, y in ((u, v), (v, w), (w, u)))
        assert (failed == 0) == (p == 1 and u+v+w == 0)
        assert u+v+w <= 3*failed
        states += 1
    for bits in product(range(2), repeat=5):
        x, a, b = bits[:3], bits[3], bits[4]
        failed = sum(t+y != 1 for t in x for y in (a, b))
        assert (failed == 0) == (x[0] == x[1] == x[2] == 1-a == 1-b)
        assert min(sum(x), 3-sum(x)) <= failed
        states += 1
    return states


def connected_rows(triplets, m):
    variables = len(triplets)*5
    sets = [[] for _ in range(m)]
    for j, triplet in enumerate(triplets):
        for i, target in enumerate(triplet):
            sets[target].append(5*j+i)
        for i in range(3):
            for b in (3, 4):
                sets.append([5*j+i, 5*j+b])
    padding = []
    for row in sets:
        assert 1 <= len(row) <= 3
        while len(row) < 3:
            row.append(variables)
            padding.append(variables)
            variables += 1
    groups = []
    for j in range(len(triplets)):
        g = [sets[m+6*j][-1], sets[m+6*j+1][-1], sets[m+6*((j+1) % len(triplets))+2][-1]]
        groups.append(g)
        for x in g:
            padding.remove(x)
    groups.extend(padding[i:i+3] for i in range(0, len(padding), 3))
    for u, v, w in groups:
        sets.extend([[variables, u, v], [variables, v, w], [variables, w, u]])
        variables += 1
    assert all(len(set(t)) == 3 for t in sets)
    assert len(sets) == variables == 4*m+9*len(triplets)
    assert set(Counter(x for row in sets for x in row).values()) == {3}
    assert len(set(x for row in sets for x in row)) == variables
    return sets


def graph(rows):
    n = len(rows)
    adj = [set() for _ in range(2*n)]
    for i, row in enumerate(rows):
        for v in row:
            adj[i].add(n+v)
            adj[n+v].add(i)
    assert all(len(a) == 3 for a in adj)
    return adj


def distances(adj, root):
    dist = {root: 0}
    todo = deque([root])
    girth = len(adj)+1
    while todo:
        x = todo.popleft()
        for y in adj[x]:
            if y not in dist:
                todo.append(y)
                dist[y] = dist[x]+1
            elif dist[y] >= dist[x]:
                girth = min(girth, dist[x]+dist[y]+1)
    assert len(dist) == len(adj)
    return girth


def count_exact(rows):
    # 选择最短的尚待满足行，递归删除已满足行和互斥选项。
    columns = [0]*len(rows)
    for i, row in enumerate(rows):
        for v in row:
            columns[v] |= 1 << i

    def extend(free):
        if not free:
            return 1
        cols = min(([columns[v] for v in row if not (columns[v] & ~free)]
                    for i, row in enumerate(rows) if free & (1 << i)), key=len)
        return sum(extend(free ^ col) for col in cols)
    return extend((1 << len(rows))-1)


def check_base():
    checked = 0
    # 原件的三色各取两个元素，逐一枚举全部度数在一到三之间的关联表。
    stock = list(product((0, 1), (2, 3), (4, 5)))
    for mask in range(1 << len(stock)):
        left = [t for i, t in enumerate(stock) if (mask >> i) & 1]
        degree = Counter(x for group in left for x in group)
        if not all(1 <= degree[x] <= 3 for x in range(6)):
            continue
        original = sum(len(set(u+v)) == 6 for i, u in enumerate(left) for v in left[:i])
        rows = connected_rows(left, 6)
        assert distances(graph(rows), 0) >= 4
        assert count_exact(rows) == original
        checked += 1
    return checked


def check_cyclic():
    # 在三对三完全二分图上枚举所有长度小于十二的循环非回头走法。
    adj = graph([[0, 1, 2]]*3)
    conditions = set()

    def walk(path):
        u = path[-1]
        if len(path) > 1 and u == path[0] and path[-2] != path[1]:
            coeff = [0]*9
            for x, y in zip(path, path[1:]):
                i, j = (x, y-3) if x < 3 else (y, x-3)
                coeff[3*i+j] += 1 if x < 3 else -1
            assert any(coeff)
            if next(a for a in coeff if a) < 0:
                coeff = [-c for c in coeff]
            conditions.add(tuple(coeff))
        if len(path) < 12:
            for v in sorted(adj[u]):
                if len(path) <= 1 or path[-2] != v:
                    walk(path+[v])

    for first in range(3):
        walk([first])
    maximum = max(sum(c[i] != 0 for c in conditions) for i in range(9))
    prime = maximum+13
    while any(prime % q == 0 for q in range(2, isqrt(prime)+1)):
        prime += 1
    shifts = [None]*9

    def minor(n):
        # 素数阶本原单位根上，按指数余数归并的系数全相等恰好判零。
        values = [0]*prime
        for perm in permutations(range(n)):
            e = sum(shifts[3*i+perm[i]] for i in range(n)) % prime
            inversions = sum(perm[i] > perm[j] for i in range(n) for j in range(i+1, n))
            values[e] += (-1)**inversions
        return len(set(values)) > 1

    for i in (1, 2, 3, 5, 6, 7, 0, 4, 8):
        forbidden = set()
        for c in conditions:
            if not c[i] or any(x and j != i and shifts[j] is None for j, x in enumerate(c)):
                continue
            fixed = sum(v*(z or 0) for v, z in zip(c, shifts))
            forbidden.add((-fixed*pow(c[i], -1, prime)) % prime)
        for a in range(prime):
            if a not in forbidden:
                shifts[i] = a
                if i % 4 or minor(i//4+1):
                    break
        else:
            raise AssertionError('未找到合法的循环移位')
    assert all(sum(a*b for a, b in zip(c, shifts)) % prime for c in conditions)
    rows = [[j*prime+(s+shifts[3*i+j]) % prime for j in range(3)]
            for i in range(3) for s in range(prime)]
    covered = graph(rows)
    # 同一基点的所有覆盖点互相相差一个循环平移。
    g = min(distances(covered, i*prime) for i in range(6))
    assert g >= 12 and minor(3)
    return len(conditions), prime, g


if __name__ == '__main__':
    assert __debug__, '核验需要保留断言'
    print('局部保护和等值状态', check_guards(), '连通化前后恰一解计数一致的三元组表', check_base())
    print('基图短圈的非零条件数、覆盖次数及实测二分围长', *check_cyclic())
