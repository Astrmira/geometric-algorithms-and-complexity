"""独立枚举两条实际三角形割的分母，并检查五个最小连通图的正对偶。"""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement
from math import lcm


def require(ok, message):
    if not ok:
        raise ValueError(message)


# 名称记录旧紧分量和所在侧，数值相同的异名位置仍分开计。
FORMS = {"s": (1, 0, 0), "S": (-1, 0, 1), "t": (0, 1, 0),
         "T": (0, -1, 1), "h": (0, 0, F(1, 2))}


def row(triangle):
    a, b, c = [sum(col) for col in zip(*(FORMS[p] for p in triangle))]
    return a, b, 1-c


def catalogue():
    types = list(combinations_with_replacement(FORMS, 3))
    sizes, pairs = {}, 0
    for first, second in combinations(types, 2):
        a, b, c = row(first)
        d, e, f = row(second)
        det = a*e-b*d
        if not det:
            continue
        s, t = F(c*e-b*f, det), F(a*f-c*d, det)
        if not (0 < s < F(1, 2) and 0 < t < F(1, 2)):
            continue
        pairs += 1
        common = list((Counter(first) & Counter(second)).elements())
        for k in range(min(2, len(common))+1):
            for shared in set(combinations(common, k)):
                sites = Counter(first+second)-Counter(shared)
                for fixed in (True, False):
                    if not fixed and sites["h"]:
                        continue
                    den = lcm(s.denominator, t.denominator, 2 if fixed else 1)
                    n = 6-k
                    # 至少两个同侧点而另一侧无点时须增加一个补点。
                    for u, v in (("s", "S"), ("t", "T")):
                        n += (min(sites[u], sites[v]) == 0 and max(sites[u], sites[v]) >= 2)
                    if fixed:
                        n += max(0, 3-sites["h"])
                    key = k, den
                    sizes[key] = min(sizes.get(key, n), n)
    spectra = [sorted(den for i, den in sizes if i == k) for k in range(3)]
    require(spectra == [[3, 4, 5, 6, 8, 10, 12], [3, 4, 5, 6, 8, 10], [3, 4, 6]],
            "两行分母谱不符")
    print(f"两组自由变量均不取半值时有 {pairs} 个可行独立等式对。")
    print("按共有零、一、二个顶点排列的分母谱为", spectra)
    return {key: n for key, n in sizes.items() if key[1] >= 8}


def solve(matrix, rhs):
    """满秩方阵上的分数消元。"""
    n = len(rhs)
    aug = [list(map(F, row))+[F(b)] for row, b in zip(matrix, rhs, strict=True)]
    for i in range(n):
        j = next((j for j in range(i, n) if aug[j][i]), None)
        require(j is not None, "紧行组不满秩")
        aug[i], aug[j] = aug[j], aug[i]
        aug[i] = [x/aug[i][i] for x in aug[i]]
        for j in range(n):
            if i != j:
                aug[j] = [x-aug[j][i]*y for x, y in zip(aug[j], aug[i])]
    return [r[-1] for r in aug]


# 每行只存重叠数、分母、紧边与连接不同分量的松边。两个三角形按顺序编号。
WITNESSES = [
    (1, 8, "05 35 16 26 47 48 78", ""),
    (1, 10, "05 25 13 14 67 68 78", "06"),
    (0, 8, "03 04 16 26 57 58 78", ""),
    (0, 10, "03 13 26 46 56 78 79 89", "07"),
    (0, 12, "06 16 26 37 47 58 59 89", "03"),
]


def verify(k, den, tight, slack):
    first, second = (0, 1, 2), ((0, 3, 4) if k else (3, 4, 5))
    def load(words):
        return [tuple(map(int, edge)) for edge in words.split()]
    base = load(tight)
    eq = [first, second, *base]
    n = len(eq)
    edges = set(combinations(first, 2)) | set(combinations(second, 2)) | set(base) | set(load(slack))
    require(all(0 <= i < j < n for i, j in edges), "边的编号有误")
    seen = {0}
    for _ in range(n):
        for i, j in edges:
            if i in seen or j in seen:
                seen.update((i, j))
    require(len(seen) == n, "图不连通")
    matrix = [[int(v in support) for v in range(n)] for support in eq]
    x = solve(matrix, [1]*n)
    y = solve(list(zip(*matrix)), [1]*n)
    require(all(0 < p < 1 for p in x), "点不在开单位盒内")
    require(all(x[i]+x[j] <= 1 for i, j in edges), "越过原边约束")
    require({e for e in edges if x[e[0]]+x[e[1]] == 1} == set(base), "原紧边多于或少于指定边")
    require(all(yj > 0 for yj in y) and sum(x) == sum(y), "无严格正的最优对偶")
    require(lcm(*(p.denominator for p in x)) == den, "原始分母有误")
    print(f"共有 {k} 个顶点，分母 {den}，{n} 个点，唯一最优值 {sum(x)}。")
    return n


if __name__ == "__main__":
    minimal = catalogue()
    actual = {(k, d): verify(k, d, edges, link) for k, d, edges, link in WITNESSES}
    require(actual == minimal, "最小图的规模与标签下界不一致")
