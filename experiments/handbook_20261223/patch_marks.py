"""对 1019–1023 中的正面积相交、嵌套标记与跨轮承接作整数核对。"""
from functools import lru_cache
from itertools import combinations
from math import prod
from random import Random


def det(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])


def tri(a, b, c):
    if det(a, b, c) == 0:
        return None
    return (a, b, c) if det(a, b, c) > 0 else (a, c, b)


def edges(t):
    return tuple(zip(t, t[1:]+t[:1]))


@lru_cache(maxsize=100000)
def overlap(t, u):
    # 两个凸三角形的分离轴只需看边的法向。共边和共顶点不能代替开交。
    for x, y in ((t, u), (u, t)):
        for a, b in edges(x):
            if max(det(a, b, c) for c in y) <= 0:
                return False
    return True


@lru_cache(maxsize=None)
def triangulate(vertices):
    if len(vertices) <= 2:
        return ((),)
    return tuple((tri(vertices[0], v, vertices[-1]),)+left+right
                 for i, v in enumerate(vertices[1:-1], 1)
                 for left in triangulate(vertices[:i+1])
                 for right in triangulate(vertices[i:]))


def table(mesh, triangles):
    nbr = [sum(1 << i for i, z in enumerate(mesh) if len(set(t) & set(z)) == 2)
           for t in mesh]
    result = {}
    for d in triangles:
        mask = sum(1 << i for i, t in enumerate(mesh) if overlap(t, d))
        assert mask
        todo = mask & -mask
        seen = 0
        while todo:
            bit = todo & -todo
            seen |= bit
            todo = (todo | nbr[bit.bit_length()-1]) & mask & ~seen
        assert seen == mask
        result[d] = mask
    return result


def polygon():
    pts = tuple((x, x*x) for x in range(-4, 5))
    candidates = tuple(combinations(pts, 3))
    meshes = triangulate(pts)
    assert len(meshes) == 429
    first = table(meshes[0], candidates)
    proper = tests = 0
    for mid in meshes:
        second = table(mid, candidates)
        for d, mask in second.items():
            via = 0
            for i, t in enumerate(mid):
                if mask & (1 << i):
                    via |= first[t]
            assert first[d] & ~via == 0
            proper += first[d] != via
            tests += 1
    assert proper > 0
    return tests, proper


def stacked(depth):
    # 逐层在每个三角形的重心插入内点，所得网可以逆序删去整批互不相邻的星。
    sides = 3**depth
    levels = [(((-sides, 0), (sides, 0), (0, sides)),)]
    for _ in range(depth):
        new = []
        for t in levels[-1]:
            assert all(sum(c) % 3 == 0 for c in zip(*t))
            p = tuple(sum(c)//3 for c in zip(*t))
            new.extend(tri(a, b, p) for a, b in edges(t))
        assert len(new) == 3*len(levels[-1])
        levels.append(tuple(new))
    return levels


def grid():
    # 特意包含共线、反向对角线和边界接触。这里测试同一片上的保护与释放。
    rng = Random(1021)
    pts = tuple((x, y) for x in range(5) for y in range(4))
    mesh = []
    for x in range(4):
        for y in range(3):
            a, b, c, d = (x, y), (x+1, y), (x+1, y+1), (x, y+1)
            mesh.extend(((a, b, c), (a, c, d)) if (x+y) % 2 else ((a, b, d), (b, c, d)))
    candidates = [t for t in (tri(*p) for p in combinations(pts, 3)) if t]
    masks = table(mesh, candidates)
    for j, t in enumerate(mesh):
        assert sum(1 << i for i, u in enumerate(mesh) if overlap(t, u)) == 1 << j
    passed = 0
    for _ in range(128):
        weights = [1+rng.randrange(20)**2 for _ in mesh]
        total = sum(weights)
        draws = rng.choices(range(len(mesh)), weights, k=len(mesh))
        prev = (1 << len(mesh))-1
        for h in (1, 2, 4, 8):
            width = len(mesh)//h
            marked = sum(1 << i for i in set(draws[:width]))
            assert marked.bit_count() <= width and marked & ~prev == 0
            prev = marked
            for mask in set(masks.values()):
                if marked & mask:
                    continue
                mass = sum(w for j, w in enumerate(weights) if mask & (1 << j))
                # 对每个未检出的候选直接检查精确漏检率，避免浮点指数。
                assert (total-mass)**width * 2**(width*mass//total) <= total**width
                passed += 1
    return len(candidates), passed


def multiscale():
    levels = stacked(4)
    rng = Random(1022)
    for seed in range(25):
        mesh = levels[-1]
        tags = {t: {i, 90 + (i % 3), 100+seed} for i, t in enumerate(mesh)}
        weight = {i: 1+rng.randrange(300) for i in range(125)}
        mass = lambda group: 1 + sum(weight[i] for i in group)
        size = len(mesh)
        rat = []
        initial = {s: sum(mass(x)**s for x in tags.values()) for s in (1, 2, 3)}
        for new in reversed(levels[:-1]):
            nxt = {}
            for d in new:
                rows = [tags[t] for t in mesh if overlap(t, d)]
                assert len(rows) == 3
                nxt[d] = set.union(*rows)
                assert mass(nxt[d]) < sum(map(mass, rows))
            rat.append(len(mesh)//len(new))
            assert len(new)*prod(rat) == size
            for s in initial:
                assert sum(mass(y)**s for y in nxt.values()) <= prod(rat)**(s-1)*initial[s]
            mesh, tags = new, nxt
    return 25*(len(levels)-1)


def main():
    a, b = polygon()
    c, d = grid()
    steps = multiscale()
    print(f"核对 {a} 个三角形经中间网的传递，{b} 个出现真包含。")
    print(f"整数格上核对 {c} 个非退化三角形，{d} 次未命中的精确概率比较。")
    print(f"核对 {steps} 批独立删星的重叠数、重复标签去重和一至三次矩。")


if __name__ == "__main__":
    main()
