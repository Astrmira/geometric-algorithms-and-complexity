"""用整数和有理数核对投影熵损失、分层链式法则及四点标架的秩。"""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import prod

from projective_basis import grid, independent


def power_entropy(counts):
    # n 个等概率样本的任意分组，其二进熵乘 n 再取二的幂。
    n = sum(counts.values())
    assert n
    return F(n**n, prod(v**v for v in counts.values() if v))


def gap(law, forms):
    n = sum(law.values())
    images = [Counter() for _ in forms]
    for (x, y), mass in law.items():
        for row, (a, b) in zip(images, forms, strict=True):
            row[a*x+b*y] += mass
    for i, j in combinations(range(3), 2):
        a, b = forms[i]
        c, d = forms[j]
        assert a*d != b*c
        assert len({(a*x+b*y, c*x+d*y) for x, y in law}) == len(law)
    projected = [power_entropy(row) for row in images]
    original = power_entropy(law)
    lhs = prod(projected)**2/original**3
    rhs = prod(a*b/original for a, b in combinations(projected, 2))
    assert lhs == rhs and lhs >= 1
    # 对数下界 1-1/t 足以在这些有限样本上验证文中的常数。
    off = n-max(law.values())
    assert 1-1/lhs >= F(2*off, 10**7)
    return lhs


def atom_checks():
    forms = (((1, 0), (0, 1), (1, 1)), ((-1, 7), (3, -2), (5, 1)))
    tests = 0
    atoms = tuple(product(range(3), range(2)))
    for values in product(range(4), repeat=len(atoms)):
        if not any(values):
            continue
        law = {a: v for a, v in zip(atoms, values, strict=True) if v}
        for fs in forms:
            gap(law, fs)
            tests += 1
    for heavy in (10, 100, 1000, 10000):
        for fs in forms:
            gap({(0, 0): heavy, (0, 1): 1, (1, 0): 1}, fs)
            tests += 1
    return tests


def hierarchical():
    # 三种不同误差方向均可用直线截距和当前节点解出儿子投影。
    dirs = (-1, 0, 1)
    forms = tuple((-s, 1) for s in dirs)
    leaves = {}
    alphabet = ((0, 0), (1, 1), (2, 0), (0, 3))
    for path in product(alphabet, repeat=4):
        x = sum(p[0]*100**(3-j) for j, p in enumerate(path))
        y = sum(p[1]*100**(3-j) for j, p in enumerate(path))
        leaves[path] = (x, y)
    counts = {p: 1+(2*x+3*y) % 3 for p, (x, y) in leaves.items()}
    groups = [Counter() for _ in dirs]
    labels = []
    for path, (x, y) in leaves.items():
        lines = []
        for i, s in enumerate(dirs):
            a = (x+y+2*i) % 5-2
            b = 10**9*(y-s*x)-a*x
            lines.append((a, b))
            groups[i][a, b] += counts[path]
        labels.append((path, lines))
    cap, gained = F(1), 0
    for level in range(4):
        gain_level = 0
        for parent in product(alphabet, repeat=level):
            readings = {}
            dist = Counter()
            for path, lines in labels:
                if path[:level] != parent:
                    continue
                child = path[level]
                dist[child] += counts[path]
                for s, line in zip(dirs, lines, strict=True):
                    val = child[1]-s*child[0]
                    assert readings.setdefault((s, line), val) == val
            cap *= gap(dist, forms)
            gain_level += sum(dist.values())-max(dist.values())
        gained += gain_level
        assert gain_level >= sum(counts.values())//2
    # 每条线在这批样本中是点的确定函数，链式法则化为整数比值。
    total = power_entropy(counts)
    conditional = prod(total/power_entropy(g) for g in groups)
    assert conditional**2*cap <= total**3
    return len(leaves), gained


def grid_families(nx, ny, families):
    pts = list(product(range(nx), range(ny)))
    rows = {}
    for a, b in families:
        for k, (x, y) in enumerate(pts):
            rows.setdefault((a, b, a*x+b*y), []).append(k)
    rows = {h: vs for h, vs in rows.items() if len(vs) >= 3}
    # 每个方向取前两点作为基点，其他点以三点共线行列式线性化。
    mat = {}
    for h, vs in rows.items():
        i, j = vs[:2]
        for k in vs[2:]:
            row = [0]*(2*len(pts))
            for u, v, w in ((i, j, k), (j, k, i), (k, i, j)):
                row[2*u] = pts[v][1]-pts[w][1]
                row[2*u+1] = pts[w][0]-pts[v][0]
            mat[h, k] = row
    return 2*len(pts)-len(independent(mat))


def main():
    print(f"三个投影的熵损失通过 {atom_checks()} 组整数权重核对。")
    n, gained = hierarchical()
    print(f"四层分团含 {n} 个末层位置，逐层非最重儿子质量计数总和为 {gained}。")
    base = [(1, 0), (0, 1), (1, -1)]
    for nx, ny in ((5, 5), (5, 8), (9, 5)):
        first = grid_families(nx, ny, base)
        second = grid_families(nx, ny, base+[(1, 1)])
        # 三族线只有两个坐标方向和一个对角方向，允许额外四个自由度。
        assert first == 12 and second == 8, (nx, ny, first, second)
        print(f"{nx} 乘 {ny} 格点，三族线维数 {first}，四族线维数 {second}。")
    print("以下方基只固定四点，不指定第五点坐标。")
    for size in (4, 5, 6):
        grid(size, free_parameter=False)
    print("有限检验不能代替临界极限和一般构型的证明。")


if __name__ == "__main__":
    main()
