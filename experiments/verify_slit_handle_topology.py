"""笔记 344。沿峰线切缝，逐个接回圆盘，按实际小边计数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import pairwise

from verify_actual_triangle_surfaces import Partition
from verify_local_cuttings import check


def strip_index(i, k):
    return int(format(i-1, f"0{k}b")[::-1], 2)+1


def surface(k, handles):
    s = 1 << k
    d = 64
    y = [0]+[d**(2*t) for t in range(1, s+2)]
    scale = 1000*y[-1]
    x = [0]+[scale**(3*i) for i in range(1, s+1)]
    right = 3*x[-1]
    index = {strip_index(i, k): i for i in range(1, s+1)}
    check(len(index) == s, "峰线高度重复")
    # 顶点由纸片编号及平面位置共同标识，只合并指定接边的端点。
    ids = {}
    edge_table = defaultdict(list)
    faces = []

    def point(tag, a, b):
        return ids.setdefault((tag, a, b), len(ids))

    def disk(path, split=None):
        check(len(set(path)) == len(path), "圆盘片有重复角点")
        idx = len(faces)
        faces.append(path)
        for a, b in pairwise(path+[path[0]]):
            # 只有裂缝下岸使用独立的小边号，与同端点的上岸保持分开。
            key = (min(a, b), max(a, b), int(split == (a, b)))
            edge_table[key].append((idx, a, b))

    levels = []
    for t in range(s+2):
        line = [0, right]
        if t in index:
            u = x[index[t]]
            line.extend([u, 2*u])
        if t == 0:
            for i in range(1, s+1):
                line.extend([x[i]//2, 3*x[i]//4])
        levels.append([point(0, z, y[t]) for z in sorted(line)])
    for t in range(s+1):
        line = levels[t+1]
        split = (line[2], line[1]) if t < s else None
        disk(levels[t]+list(reversed(line)), split)
    for i in range(1, handles+1):
        t, u = strip_index(i, k), x[i]
        a, b = u//2, 3*u//4
        check(2*x[i-1] < a < b < u, "底边端口碰到邻接主带")
        l, r = point(i, u, 0), point(i, 2*u, 0)
        disk([l, r, point(0, 2*u, y[t]), point(0, u, y[t])])
        disk([point(i, a, -2), point(i, 2*u, -2), r, l, point(i, u, -1),
              point(i, b, -1), point(0, b, 0), point(0, a, 0)])
        slope = Q(1, d**t)
        after = Q(1, d**t+d**(t+1)) if t < s else Q(-d**t, y[-1]-y[t])
        check(Q(1, d) >= slope > after and slope*y[t] == d**t, "接合后斜率次序有误")
    components = Partition(len(faces))
    boundary = Partition(len(ids))
    degree = Counter()
    for data in edge_table.values():
        check(len(data) in (1, 2), "小边岸数不是一或二")
        if len(data) == 1:
            _, a, b = data[0]
            boundary.join(a, b)
            degree.update((a, b))
        else:
            (i, a, b), (j, c, d0) = data
            check((a, b) == (d0, c), "接边方向错误")
            components.join(i, j)
    check(components.number() == 1, "曲面断开")
    check(len(degree) == len(ids) and set(degree.values()) == {2}, "出现内部点或边界分叉")
    circles = boundary.number()
    chi = len(ids)-len(edge_table)+len(faces)
    check(chi == 1-s-handles and circles == s+1-handles, "欧拉示性数或边界圈数错误")
    check(2-chi-circles == 2*handles, "亏格错误")
    return len(ids), len(edge_table), len(faces)


if __name__ == "__main__":
    data = [surface(k, h) for k in range(1, 6) for h in range((1 << k)+1)]
    print("逐次接合实例", len(data), "顶点", sum(p[0] for p in data),
          "小边", sum(p[1] for p in data), "平坦片", sum(p[2] for p in data))
