"""在整数格上用有理数检验射影生成、坐标归一和保留生成关联的方基。"""
from fractions import Fraction as F
from itertools import combinations
from math import gcd


def cross(x, y):
    return tuple(x[i]*y[j]-x[j]*y[i] for i, j in ((1, 2), (2, 0), (0, 1)))


def dot(x, y):
    return sum(u*v for u, v in zip(x, y, strict=True))


def chart(v):
    assert any(v)
    axis = max(range(3), key=lambda i: abs(v[i]))
    return tuple(F(x, v[axis]) for x in v), axis


def line_id(p, q):
    a, b, c = cross((*p, 1), (*q, 1))
    d = gcd(a, b, c)
    if a < 0 or a == 0 and b < 0:
        d = -d
    return a//d, b//d, c//d


def independent(vectors):
    basis = {}
    rows = []
    for key in sorted(vectors):
        v = list(vectors[key])
        for j in sorted(basis):
            if not v[j]:
                continue
            value = v[j]
            v = [a-value*b for a, b in zip(v, basis[j], strict=True)]
        if any(v):
            j = next(k for k, a in enumerate(v) if a)
            basis[j] = tuple(F(a, v[j]) for a in v)
            rows.append(key)
    return rows


def grid(size, *, free_parameter=True):
    points = [(x, y) for x in range(size+1) for y in range(size+1)]
    frame = {(0, 0), (0, size), (size, 0), (size, size)}
    seeds = {p for p in points if any(x in (0, size) for x in p)}
    lines = {}
    for p, q in combinations(points, 2):
        h = line_id(p, q)
        lines.setdefault(h, set()).update((p, q))
    lines = {h: sorted(row) for h, row in lines.items() if len(row) >= 3}
    incidence = {(p, h) for h in lines for p in lines[h]}
    truth = {p: chart((p[0]+p[1]-size, *p)) for p in points}
    for h, row in lines.items():
        truth[h] = chart(cross(truth[row[0]][0], truth[row[1]][0]))
    for p, h in incidence:
        assert dot(truth[p][0], truth[h][0]) == 0
    assert {truth[p][0] for p in frame} == {(1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 1, 1)}
    free = [(p, i) for p in sorted(seeds-frame) for i in range(3) if i != truth[p][1]]
    theta = free.pop(len(free)//2) if free_parameter else None
    fixed = 8+int(free_parameter)
    r = 2*len(seeds)-fixed
    assert len(free) == r and theta not in free
    coords = {p: truth[p][0] for p in seeds}
    deriv = {p: [tuple(F((p, i) == f) for i in range(3)) for f in free] for p in seeds}
    used = set()

    def extend(u, a, b):
        nonlocal used
        assert u not in coords
        x, y = coords[a], coords[b]
        z = cross(x, y)
        standard, axis = truth[u]
        scale = z[axis]
        assert scale and tuple(q/scale for q in z) == standard
        coords[u] = standard
        deriv[u] = []
        for dx, dy in zip(deriv[a], deriv[b], strict=True):
            dz = tuple(s+t for s, t in zip(cross(dx, y), cross(x, dy), strict=True))
            du = tuple((dz[i]-standard[i]*dz[axis])/scale for i in range(3))
            assert du[axis] == 0
            deriv[u].append(du)
        # 两个新分量的线性方程以所选叉积分量为行列式，允许符号差。
        i, j = [k for k in range(3) if k != axis]
        assert abs(x[i]*y[j]-x[j]*y[i]) == abs(scale)
        for v in (a, b):
            edge = (u, v) if len(u) == 2 else (v, u)
            assert edge in incidence and edge not in used
            used.add(edge)

    while len(coords) < len(truth):
        prev = len(coords)
        for h, row in lines.items():
            known = [p for p in row if p in coords]
            if h not in coords and len(known) >= 2:
                extend(h, *known[:2])
        for p in points:
            known = [h for h in lines if h in coords and (p, h) in incidence]
            if p not in coords and len(known) >= 2:
                extend(p, *known[:2])
        assert prev < len(coords)
    residual = {}
    for p, h in incidence:
        residual[p, h] = tuple(dot(a, coords[h])+dot(b, coords[p])
                               for a, b in zip(deriv[p], deriv[h], strict=True))
    assert len(used) == 2*(len(coords)-len(seeds))
    assert all(not any(residual[edge]) for edge in used)
    picked = independent(residual)
    assert len(picked) == r, (size, len(picked), r)
    assert set(picked).isdisjoint(used) and len(used)+r == 2*len(truth)-fixed
    print(f"{size+1} 行正方格，点 {len(points)}，线 {len(lines)}，"
          f"关联 {len(incidence)}，保留 {len(used)} 条生成关联，缩小后的方阵秩 {r}。")


def costs():
    # 用有理指数在不平衡输入上检查独立批次与同时修剪的预算。
    tests = 0
    for k in (1, 2, 3, 8, 1000, 100003):
        bound = F(1, k)
        for i in (0, 1, 2, 3, 4):
            a = bound+(1-bound)*F(i, 4)
            for t in (4, 5, 11, 31, 60, 121):
                delta = min(F(1, 10000*t*t), bound/20)
                p = 1
                while F(1, 2**p) >= delta/4:
                    p += 2
                assert 2*a-2*delta+2+delta+delta/2 == 2*a+2-delta/2
                assert (a-3*delta)-(2*a-2*delta)+3*delta-delta/10 > delta-a
                assert (16*t+4)*delta < F(1, t)
                x = a-delta
                for _ in range(p):
                    x /= 2
                    assert x <= a-delta
                assert x < delta/4
                x = delta/10
                while x <= 3:
                    nxt = min(2*x, x+a)
                    assert nxt >= x+min(x, bound)
                    if x >= a:
                        break
                    x = nxt
                tests += 1
    print("不平衡点线表的两个方向与批次指数通过", tests, "项。")


if __name__ == "__main__":
    costs()
    for size in (4, 5, 6):
        grid(size)
    print("上述有限方基只检查精确代数步骤，条件数和渐近误差界由证明给出。")
