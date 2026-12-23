"""核对 944–945 的局部相容、整格传播与付费类型。只用 Python 标准库。"""
from collections import Counter
from functools import lru_cache
from itertools import combinations, product
from math import comb


def grid(lengths):
    dots = tuple(product(*(range(n) for n in lengths)))
    num = {v: i for i, v in enumerate(dots)}
    steps = {}
    for i, v in enumerate(dots):
        for j, n in enumerate(lengths):
            if v[j]+1 < n:
                w = v[:j]+(v[j]+1,)+v[j+1:]
                steps[i, j] = (num[w], 1 << len(steps))
    faces = []
    for i in range(len(dots)):
        for a, b in combinations(range(len(lengths)), 2):
            if (i, a) in steps and (i, b) in steps:
                ia, ab = steps[i, a]
                ib, ba = steps[i, b]
                faces.append((ab | steps[ib, a][1], ba | steps[ia, b][1]))
    return dots, steps, faces


def square_check(edges, faces):
    return all(not (edges & a and edges & b) or edges & (a | b) == a | b
               for a, b in faces)


def enumerate_boxes(lengths, dots, steps):
    """独立列出所有按轴平行整盒分块的方式。每次固定首个尚未覆盖点。"""
    choices = [[] for _ in dots]
    for box in product(*[tuple(combinations(range(n+1), 2)) for n in lengths]):
        verts = [i for i, v in enumerate(dots)
                 if all(a <= x < b for x, (a, b) in zip(v, box))]
        covered = sum(1 << i for i in verts)
        pairs = sum(bit for (i, _), (j, bit) in steps.items()
                    if covered >> i & covered >> j & 1)
        choices[verts[0]].append((covered, pairs))

    def gen(free, edges):
        if not free:
            yield edges
            return
        first = (free & -free).bit_length()-1
        for covered, pairs in choices[first]:
            if free & covered == covered:
                yield from gen(free ^ covered, edges | pairs)
    return gen((1 << len(dots))-1, 0)


def full_grid_check(lengths):
    dots, steps, faces = grid(lengths)
    boxes = set(enumerate_boxes(lengths, dots, steps))
    total = 1 << len(steps)
    if len(steps) <= 20:
        local = {mask for mask in range(total) if square_check(mask, faces)}
        assert boxes == local
        return total, len(boxes)
    assert all(square_check(mask, faces) for mask in boxes)
    return 0, len(boxes)


def read_vertex(d):
    """从每对变化方向读一次四边形，检查各条边的读法都一致。"""
    dims = range(d)
    dots, steps, faces = grid((2,)*d)
    edge = {}
    for (i, j), (k, bit) in steps.items():
        edge[i, j] = edge[k, j] = bit
    reads = Counter()
    for a, b in faces:
        for twobits in [a, b]:
            assert twobits.bit_count() == 2
            reads[twobits & -twobits] += 1
            reads[twobits - (twobits & -twobits)] += 1
    assert len(reads) == len(steps)
    assert set(reads.values()) == {d-1}

    @lru_cache(None)
    def test(outer, continuation):
        """插入全部仍透明的全截方向，从顶点按角检查端点、十字、穿墙三种记录。"""
        counts = Counter()
        for fake in range(1, 1 << d):
            if fake & ~outer:
                continue
            found = 0
            for i, j in combinations(dims, 2):
                if not (fake & ((1 << i) | (1 << j))):
                    continue
                found += 1
                if not (outer >> i & outer >> j & 1):
                    counts["穿墙"] += 1
                elif continuation >> (i*d+j) & continuation >> (j*d+i) & 1:
                    counts["虚十字"] += 1
                else:
                    counts["端点"] += 1
            assert found == comb(d, 2)-comb(d-fake.bit_count(), 2)
        return counts

    stats = Counter()
    for opened in enumerate_boxes((2,)*d, dots, steps):
        for v in range(len(dots)):
            outer = sum(1 << j for j in dims if not opened & edge[v, j])
            continuation = 0
            for i, j in combinations(dims, 2):
                if not (outer >> i & outer >> j & 1):
                    continue
                for h, a in [(i, j), (j, i)]:
                    away = v ^ (1 << (d-1-a))
                    if not opened & edge[away, h]:
                        continuation |= 1 << (h*d+a)
            stats.update(test(outer, continuation))
    return len(reads), stats


def check_conflict():
    """在两张原坐标面上独立延长同一实际三角形的截段。"""
    triangle = ((1, -1), (1, 1), (3, 0))
    # 只需 y 的严格正性和横边在 z=0 的两个交点。
    assert all(y > 0 for y, z in triangle)
    on_z = set()
    for (y, z), (v, w) in combinations(triangle, 2):
        if z*w <= 0 and z != w:
            assert (y*w-v*z) % (w-z) == 0
            on_z.add((y*w-v*z)//(w-z))
    assert on_z == {1, 3}
    # 选 y<0,z>0 的入射。在 z=0 上延长，在 y=0 上没有种子。
    assert bool(on_z) != any(y == 0 for y, z in triangle)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    for sizes in [(2, 2), (2, 2, 2), (3, 2, 2), (2, 2, 2, 2)]:
        total, legal = full_grid_check(sizes)
        if total:
            print("尺寸", sizes, "全枚举开闭标记", total, "与整盒分块完全相同，合格", legal)
        else:
            print("尺寸", sizes, "由整盒分块枚举并检查四边形", legal)
    for d in (3, 4):
        readings, stats = read_vertex(d)
        assert len(stats) == 3
        print("维数", d, "单顶点入射数", readings, "每入射读法", d-1, "局部收费选择", dict(stats))
    check_conflict()
    print("同一侧面在两个截面上独立延长会给出不同状态，坐标检查通过。")


if __name__ == "__main__":
    main()
