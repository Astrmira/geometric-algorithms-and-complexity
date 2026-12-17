"""笔记 469–472。核对折线接合、两侧支撑及非凸星形域上的取锥体积。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations
from random import Random

from verify_local_cuttings import check


def edges(path):
    return zip(path, path[1:] + path[:1])


def orient(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1]) - (b[1]-a[1])*(c[0]-a[0])


def volume(a, b, c, d):
    # 返回六倍有向体积。用三角形上的高度差展开。
    return ((d[2]-a[2])*orient(a, b, c) +
            (b[2]-a[2])*orient(a, c, d) -
            (c[2]-a[2])*orient(a, b, d))


def surface(a, b, c):
    # 高度在投影三角形上的积分乘六。
    return orient(a, b, c)*(a[2]+b[2]+c[2])


def cap_faces(b, a):
    for v in range(len(b)-1):
        yield (b[v], b[v+1], a)


def boundary(path, centers):
    # 开链两端的外侧三角形单独求和，验证内部所有小面相消。
    def faces():
        yield from cap_faces(path, centers[-1])
        yield from cap_faces(path[::-1], centers[0])
        for a, b in zip(centers, centers[1:]):
            yield a, b, path[-1]
            yield b, a, path[0]
    o = (13, -2, -7)
    return sum(volume(o, *face) for face in faces())


def strip(rng, total, b, r):
    path = [(i, 0, -i*i) for i in range(b+1)]
    centers = [(rng.randrange(b+1), 1, 4*i*b*b) for i in range(r+1)]
    # 保留一次零体积变更，以检查边界相消对退化四面体的处理。
    centers.insert(r//2, centers[r//2])
    low = list(cap_faces(path, centers[0]))
    high = list(cap_faces(path, centers[-1]))
    for f in low+high:
        check(all(volume(*f, q) <= 0 for q in path), "首末扇面没有支撑整排底点")
    for p in centers:
        check(all(volume(*f, p) >= 0 for f in low), "扇心越过下支撑面")
        check(all(volume(*f, p) <= 0 for f in high), "扇心越过上支撑面")
    for k, f in ((0, low[0]), (-1, low[-1])):
        check(all(volume(*f, q) >= 0 for q in centers+[path[k]]), "短侧分离失败")
    pieces = [volume(x, y, *e)
              for x, y in zip(centers, centers[1:]) for e in zip(path, path[1:])]
    check(min(pieces) == 0 and pieces.count(0) == b, "取向或退化数不符")
    check(sum(pieces) == boundary(path, centers), "折线接合的边界通量错误")
    total.update(rows=1, pieces=len(pieces), degenerate=b)


def point_in_star(q, polygon):
    # 各径向三角形包含边界，中心在坐标原点。
    p = (0, 0)
    return any(min(orient(p, a, q), orient(a, b, q), orient(b, p, q)) >= 0
               for a, b in edges(polygon))


def upper(polygon):
    # 枚举小点集上凸壳，支撑平面多点共面时重新取样。
    faces = []
    for tri in combinations(polygon, 3):
        if orient(*tri) == 0:
            return []
        signs = [volume(*tri, p) for p in polygon]
        if signs.count(0) > 3:
            return []
        a, b, c = tri
        if orient(a, b, c) < 0:
            b, c = c, b
            signs = [-s for s in signs]
        if max(signs) <= 0:
            q = tuple((a[i]+b[i]+c[i])/3 for i in range(2))
            if point_in_star(q, polygon):
                faces.append((a, b, c))
    return faces


def star(rng, total):
    # 用有理圆周方向、不同半径生成有凹角的围边。
    o = (0, 0, 5)
    directions = [(Q(1), Q(0)), (Q(3, 5), Q(4, 5)), (Q(0), Q(1)),
                  (-Q(4, 5), Q(3, 5)), (-Q(1), Q(0)), (-Q(5, 13), -Q(12, 13)),
                  (Q(8, 17), -Q(15, 17))]
    for _ in range(100):
        polygon = []
        for x, y in directions:
            d = Q(rng.randrange(3, 79), 11)
            polygon.append((d*x, d*y, 5-2*d))
        faces = upper(polygon)
        if faces:
            break
    else:
        raise ArithmeticError("未取得非退化上凸壳")
    check(len(faces) == len(polygon)-2, "星内三角形数错误")
    check(sum(orient(*tri) for tri in faces) == sum(orient(o, a, b) for a, b in edges(polygon)),
          "裁回星形域后投影面积错误")
    reflex = sum(orient(polygon[i-2], polygon[i-1], polygon[i]) < 0
                 for i in range(len(polygon)))
    for a, b in edges(polygon):
        check(all(volume(a, b, o, p) <= 0 for p in polygon), "旧屋面缺少上支撑")
    mid = sum(surface(*f) for f in faces)
    top = sum(surface(o, a, b) for a, b in edges(polygon))
    upper_cones = [volume(*f, o) for f in faces]
    check(min(upper_cones) >= 0 and sum(upper_cones) == top-mid, "蓝图取锥体积错误")
    floor = (0, 0, min(p[2] for p in polygon)-1)
    old = [(x, y, z-Q(rng.randrange(5), 3)) for x, y, z in polygon]
    bottom = sum(surface(floor, a, b) for a, b in edges(old))
    lower_cones = [volume(floor, *f) for f in faces]
    walls = []
    for (a, b), (u, v) in zip(edges(old), edges(polygon)):
        walls.extend((volume(floor, a, b, v), volume(floor, a, v, u)))
    check(min(lower_cones+walls) >= 0 and sum(lower_cones+walls) == mid-bottom,
          "红图的扇心及升高边带体积错误")
    total.update(stars=1, nonconvex=int(reflex > 0), cones=len(upper_cones)+len(lower_cones),
                 positive=sum(v > 0 for v in walls))


def run():
    rng = Random(472)
    total = Counter()
    for b in (1, 3, 5, 21, 64, 125):
        for r in (1, 2, 5, 11, 16):
            for _ in range(4):
                strip(rng, total, b, r)
    for _ in range(120):
        star(rng, total)
    check(total["nonconvex"] > 0 and total["positive"] > 0, "未覆盖非凸星与升高边带")
    print("同步底链", total["rows"], "登记四面体", total["pieces"], "其中退化", total["degenerate"])
    print("有理星形域", total["stars"], "其中非凸", total["nonconvex"],
          "两侧取锥", total["cones"], "非退化升高边带取锥", total["positive"])


if __name__ == "__main__":
    run()
