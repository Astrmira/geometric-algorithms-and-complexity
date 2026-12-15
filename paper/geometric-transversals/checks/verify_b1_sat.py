"""复核笔记 135 的原始状态环构造与全切分行列下界在 K4 上的相容性。"""
from itertools import combinations, product
from random import Random

if not __debug__:
    raise RuntimeError("必须启用断言，请去掉优化参数。")

n = 4
edges = list(combinations(range(n), 2))
tests = [(u, v, n + i) for i, (u, v) in enumerate(edges)]
forms = [1 << i for i in range(n)] + [(1 << u) | (1 << v) for u, v in edges]
clauses = [(t, bits) for t in tests for bits in product(range(2), repeat=3)
           if sum(bits) % 2]
M = len(clauses)
N = 9 * M
adj = [set() for _ in range(N)]


def link(i, j):
    assert i != j and i not in adj[j]
    adj[i].add(j)
    adj[j].add(i)


# 每个文字的两个状态相邻，只有使该文字为假的状态接子句点。
cycles = [[] for _ in forms]
for i, (triple, forbidden) in enumerate(clauses):
    start = 6 * M + 3 * i
    for a, b in combinations(range(start, start + 3), 2):
        link(a, b)
    for j, (var, bit) in enumerate(zip(triple, forbidden)):
        k = 6 * i + 2 * j
        cycles[var].extend((k, k + 1))
        link(k + bit, start + j)
for cyc in cycles:
    for a, b in zip(cyc, cyc[1:] + cyc[:1]):
        link(a, b)
assert N == 54 * n and sum(map(len, adj)) == 24 * M
assert max(map(len, adj)) == 3
assert [len(c) for c in cycles] == [24] * n + [8] * len(edges)
witness = {}
for x in range(1 << n):
    bits = [(f & x).bit_count() % 2 for f in forms]
    J = {i for b, c in zip(bits, cycles) for i in c[b::2]}
    for i, (t, bad) in enumerate(clauses):
        j = next(j for j in range(3) if bits[t[j]] != bad[j])
        J.add(6 * M + 3 * i + j)
    assert len(J) == 4 * M and all(not (adj[v] & J) for v in J)
    witness[x] = J


def signature_forms(left):
    """抽出横跨两边的校验，在源图上贪心选取匹配。"""
    mixed = [t for t in tests if 0 < len(set(t) & left) < 3]
    a = min(len(left & set(range(n))), n - len(left & set(range(n))))
    assert min(len(left), len(forms) - len(left)) * 2 <= 5 * a + 2 * len(mixed)
    assert 16 * len(mixed) >= a
    used, sig = set(), []
    for u, v, w in mixed:
        if {u, v} & used:
            continue
        used.update((u, v))
        f = g = 0
        for var in (u, v, w):
            if var in left:
                f ^= forms[var]
            else:
                g ^= forms[var]
        assert f == g and f
        sig.append(f)
    assert 5 * len(sig) >= len(mixed)
    return sig


def independent_size(H):
    """极大独立集的余图最大度为二，逐分量精确计数。"""
    k = 0
    unseen = set(H)
    while unseen:
        stack = [unseen.pop()]
        size, cycle = 0, True
        while stack:
            v = stack.pop()
            size += 1
            neigh = adj[v] & H
            assert len(neigh) <= 2
            cycle &= len(neigh) == 2
            fresh = neigh & unseen
            unseen -= fresh
            stack.extend(fresh)
        k += (size + int(not cycle)) // 2
    return k


for mask in range(1, (1 << len(forms)) - 1):
    sig = signature_forms({v for v in range(len(forms)) if mask >> v & 1})
    assert 4100 * len(sig) >= n
    assert len({tuple((x & f).bit_count() % 2 for f in sig) for x in witness}) == 2 ** len(sig)

rng = Random(135136)
cases, cells, sizes = 256, 0, []
for trial in range(cases):
    order = list(range(N))
    if trial:
        rng.shuffle(order)
    I = set()
    for v in order:
        if not adj[v] & I:
            I.add(v)
    assert all(adj[v] & I for v in set(order) - I)
    seq = sorted(I)
    rng.shuffle(seq)
    A = set(seq[:(len(I) + 1) // 2])
    B = I - A
    sides = [{i for i, c in enumerate(cycles) if side.intersection(c)} for side in (A, B)]
    U, V = sides
    assert U | V == set(range(len(forms))) and 20 * min(len(U), len(V)) >= n
    spoilt = sorted(U & V)
    rng.shuffle(spoilt)
    left = set(U - V)
    for var in spoilt:
        if len(left) < len(V - left):
            left.add(var)
    assert 20 * min(len(left), len(forms) - len(left)) >= n
    sig = signature_forms(left)
    chosen = {tuple((x & f).bit_count() % 2 for f in sig): J for x, J in witness.items()}
    assert len(chosen) == 2 ** len(sig)
    sizes.append(len(chosen))
    for a, J in chosen.items():
        for b, K in chosen.items():
            forced = (J & A) | (K & B)
            H = set(order) - I - set().union(*(adj[v] for v in forced))
            opt = len(forced) + independent_size(H)
            assert opt <= 4 * M and (opt == 4 * M) == (a == b)
            cells += 1

print(f"源图为 K4，子句数 {M}，状态图顶点数 {N}，最大独立集大小 {4*M}。")
print(f"核对了 {2**len(forms)-2} 个非平凡变量划分和 {cases} 个确定性取样的极大独立集切分。")
print(f"单位子矩阵阶数范围为 {min(sizes)} 至 {max(sizes)}，逐项精确计算了 {cells} 个条件最优值。")
print("这些检查只验证有限实例。一般结论请参见随附的证明。")
