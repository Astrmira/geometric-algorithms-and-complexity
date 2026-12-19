"""按保留集逐步插入红接触，核对共同延长、见证和相同距离的分摊。"""

from collections import Counter, defaultdict
from itertools import product
from random import Random

from verify_symmetric_openings_and_extended_bands import 蓝表, 列表, 错位, 段表, 列图, 最高, 行图, 行表

计数 = Counter()


def 表面(列):
    格 = 列表(列)
    红 = {}
    for (x, y), (_, a, b) in 格.items():
        if (x-1, y) in 格:
            _, c, d = 格[x-1, y]
            红[x, y] = (x, max(a, c), min(b, d))
    蓝 = {}
    for t, a, b in 蓝表(列):
        for x in range(a, b):
            蓝[x, t] = (a, b)
            if x > a:
                assert 红[x, t] == 红[x, t-1]
    return 格, 红, 蓝


def 检查矩形(格, 蓝, 块):
    l, r, a, b = 块
    assert a < b and l < r
    for x in range(l, r):
        assert 格[x, a] == 格[x, b-1]
    for t in (a, b):
        # 缺少连续蓝配对的位置提供列端或外侧紧邻见证。
        assert any((x, t) not in 蓝 for x in range(l-1, r+1))


def 状态(格, 红, 蓝, 保留, 永久=()):
    竖切 = {p for p, e in 红.items() if e in 保留}
    对齐 = set(永久)
    for (x, t), (l, r) in 蓝.items():
        if x != l:
            continue
        遇到 = [z for z in range(l+1, r) if (z, t) in 竖切]
        if len(遇到) >= 2:
            对齐.update((j, t) for j in range(遇到[0], 遇到[-1]))
    归属 = {}
    for x, y in 格:
        if (x, y) in 归属:
            continue
        l, r, a, b = x, x+1, y, y+1
        while (l, y) in 红 and (l, y) not in 竖切:
            l -= 1
        while (r, y) in 红 and (r, y) not in 竖切:
            r += 1
        while (x, a) in 对齐:
            a -= 1
        while (x, b) in 对齐:
            b += 1
        块 = (l, r, a, b)
        检查矩形(格, 蓝, 块)
        for i in range(l, r):
            for j in range(a, b):
                assert (i, j) not in 归属
                assert ((i, j) in 红 and (i, j) not in 竖切) == (i > l)
                assert ((i+1, j) in 红 and (i+1, j) not in 竖切) == (i+1 < r)
                assert ((i, j) in 对齐) == (j > a)
                assert ((i, j+1) in 对齐) == (j+1 < b)
                归属[i, j] = 块
    assert set(归属) == set(格)
    计数["状态"] += 1
    return 归属, 对齐


def 归并(格, 蓝, 旧, e, 块, 移除):
    x, u, v = e
    l, r, a, b = 块
    assert u <= a < b <= v
    assert x in (l, r)
    右 = x == l
    距 = {a: 0, b: 0}
    for t in 移除:
        p, q = 蓝[x, t]
        assert p < x < q
        距[t] = x-p if 右 else q-x
        assert all((z, t) in 蓝 for z in range(l, r))
        assert ((p-1 if 右 else q), t) not in 蓝
        for y in (t, t-1):
            左, 右端, _, _ = 旧[x, y]
            if 右:
                assert 左 <= p and 右端 == r
            else:
                assert 右端 >= q and 左 == l
    档 = defaultdict(list)

    def 递归(h, k, 表):
        if not 表:
            return
        d = min(距[t] for t in 表)
        同 = [t for t in 表 if 距[t] == d]
        z = 同[len(同)//2]
        assert max(距[h], 距[k]) <= d
        档[d, len(同).bit_length()].append((h, k))
        for f, g in ((h, k), (h, z), (z, k)):
            宽度 = max(距[f], 距[g])
            新 = (l-宽度, r, f, g) if 右 else (l, r+宽度, f, g)
            检查矩形(格, 蓝, 新)
            assert 新[1]-新[0] <= 旧[x, z][1]-旧[x, z][0]
            计数["延长的子区间"] += 1
        计数["同距中位" if len(同) > 1 else "唯一最近"] += 1
        if len(set(距[t] for t in 表)) > 1:
            计数["同次归并有不同距离"] += 1
        递归(h, z, [t for t in 表 if t < z])
        递归(z, k, [t for t in 表 if t > z])

    递归(a, b, sorted(移除))
    for 区间 in 档.values():
        序 = sorted(区间)
        assert all(d <= f for (_, d), (f, _) in zip(序, 序[1:]))
    计数["成批归并"] += 1


def 插入(曲面, 表, 后表, e, 保留, 永久=()):
    格, 红, 蓝 = 曲面
    旧, 旧配 = 表
    新, 新配 = 后表
    x, u, v = e
    assert 旧配 <= 新配
    所涉 = {旧[x, y] for y in range(u, v)}
    纪录 = 0
    for y in range(u, v):
        l, r, a, b = 旧[x, y]
        assert 旧[x-1, y] == 旧[x, y] and u <= a < b <= v
        if y > u and (x, y) in 永久:
            assert y != a
        elif y > u:
            p, q = 蓝[x, y]
            左首 = not any(红[z, y] in 保留 for z in range(p+1, x))
            右首 = not any(红[z, y] in 保留 for z in range(x+1, q))
            assert (左首 or 右首) == (y == a)
            纪录 += int(左首 or 右首)
    assert len(所涉) == 1+纪录
    分组 = defaultdict(set)
    for z, t in 新配-旧配:
        assert u < t < v
        分组[新[z, t]].add(t)
    for 块, 移除 in 分组.items():
        l, r, a, b = 块
        assert all((z, t) in 新配-旧配 for z in range(l, r) for t in 移除)
        assert 移除 == {t for t in range(a+1, b) if 旧[l, t] != 旧[l, t-1]}
        归并(格, 蓝, 旧, e, 块, 移除)
    assert sum(map(len, 分组.values())) <= 纪录
    计数["旧块红拆"] += len(所涉)
    计数["插入"] += 1
    计数["开部交点的前缀纪录"] += 纪录


def 遍历(列):
    曲面 = 表面(列)
    红 = sorted(set(曲面[1].values()))
    状 = {}
    for 掩 in range(1 << len(红)):
        保留 = frozenset(e for i, e in enumerate(红) if (掩 >> i) & 1)
        状[保留] = 状态(*曲面, 保留)
        for e in 保留:
            之前 = 保留-{e}
            插入(曲面, 状[之前], 状[保留], e, 之前)
    计数["全子集阵列"] += 1


def 次序(列, 选):
    曲面 = 表面(列)
    红 = 选(sorted(set(曲面[1].values())))
    保留 = set()
    旧 = 状态(*曲面, 保留)
    for e in 红:
        新 = 状态(*曲面, 保留 | {e})
        插入(曲面, 旧, 新, e, 保留)
        旧 = 新
        保留.add(e)
    # 全部红接触入选后仍须补回蓝接触的两个首尾单位。
    残留 = {(x, t) for (x, t), (l, r) in 曲面[2].items() if x in (l, r-1)}
    assert 旧[1] == set(曲面[2])-残留
    assert set(段表(曲面[0], 旧[1] | 残留)) == set(列)
    for (x, y), (l, r, a, b) in 旧[0].items():
        assert r-l == 1 and 曲面[0][x, y] == 曲面[0][x, a] == 曲面[0][x, b-1]
    计数["末态须复原的蓝单位"] += len(残留)
    计数["完整次序"] += 1


def 宽孔(t, h, k):
    q = t*t
    W = (2*q+1)*t
    列 = []
    for x in range(W):
        if (x//t) % 2 == 1:
            列.extend([(x, k, h-k), (x, h+1+k, 2*h+1-k)])
        else:
            列.append((x, k, 2*h+1-k))
    格, 红, _ = 表面(列)
    行 = 行表(格)
    蓝 = 蓝表(列)
    assert 最高(列图(格)) == q
    assert 最高(行图(行, 蓝, (t-1)//2)) == q
    if k == 0:
        assert Counter(b-a for y, a, b in 蓝) == Counter({W: 2*(h-1), t: 2*(q+1)})
        两行 = {红[x, y] for y in (0, 2*h) for x in range(1, W)}
        assert 两行 == set(红.values())
        assert all(b-a >= h for x, a, b in 两行)
        assert min(sum(y != h for y in range(a, b)) for x, a, b in 两行) == h
    计数["宽孔行列图"] += 1


def 主程序():
    for t in range(2, 7):
        for h in (t*t, t**3):
            for k in range(min(3, h//2)):
                宽孔(t, h, k)
    for n in range(1, 6):
        for 类 in product(((), ((0, 4),), ((0, 2), (2, 4)), ((0, 3),), ((1, 4),)), repeat=n):
            遍历([(x, a, b) for x, 段 in enumerate(类) for a, b in 段])

    随机 = Random(844)
    for _ in range(120):
        列 = []
        h = 随机.randint(6, 22)
        for x in range(随机.randint(5, 18)):
            a = 随机.randrange(2)
            while a+2 <= h:
                b = 随机.randint(a+2, h)
                列.append((x, a, b))
                a = b+随机.randrange(2)
        次序(列, lambda 表: 随机.sample(表, len(表)))
    for q in range(4, 9):
        列 = 错位(q, 1, 0)
        次序(列, lambda 表: 表)
        次序(列, lambda 表: 表[::-1])
        次序(列, lambda 表: 随机.sample(表, len(表)))
    for 名, 数 in sorted(计数.items()):
        print(f"{名}通过 {数:,} 项")


if __name__ == "__main__":
    主程序()
