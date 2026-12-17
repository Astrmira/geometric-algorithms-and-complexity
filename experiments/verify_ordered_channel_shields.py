"""用有理数核查 452 的窄挡片、无三重交和 453 的跨组方向选择。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product

from verify_local_cuttings import check


def height(s, x):
    return s[0]*x+s[1]


def root(s):
    return -s[1]/s[0]


def template(stats):
    # 在两个分开的水平带内取四条平方根切线，横坐标完全重叠。
    # 使用 450 的射影变换，再把带的界线分开到各自的过零点。
    xi, rho, cap = F(1, 2**46), F(1, 2**75), F(8)
    lines, bands = [], []
    for band, top in enumerate([F(-2), F(-5)]):
        bottom = top-F(1, 2**16)
        floor, guard = (-top, rho/top), (-bottom, rho/bottom)
        xs = []
        for i, line in enumerate((floor, guard)):
            k = 2*band+i
            lines.append((*line, F(-1, k+2), F(1, 1)+F(k, 8)))
        for t in [1, 32, 1024, 32768]:
            a = 2-t*top+xi*t*t
            lo = 1/(cap-a-t*bottom+F(1, 4+band))
            hi = 1/(cap-a-t*top-F(1, 4+band))
            segment = ((a-cap)/t, F(1, t), lo, hi)
            lines.append(segment)
            x = 1/(cap-2+xi*t*t)
            check(height(segment, x) == (2*xi*t-top)*x, "切点射影错误")
            xs.append((x, height(segment, x)-height(floor, x)))
        left, right = (root(floor)+root(guard))/2, F(1, 6)
        check(height(floor, left) < 0 < height(guard, left), "参考边入口错误")
        for (a, u), (b, v), (c, w) in combinations(sorted(xs), 3):
            check(4*((c-b)*u+(b-a)*w) < (c-a)*v, "取样弦比不合")
        bands.append((floor, guard, left, right, xs))
    # 参考面的支撑水平且高度互异，过零点错开之后再作小平移。
    refs = [(F(0), i*rho/(2**32)) for i in [-1, 0, 1]]
    for floor, guard, left, right, samples in bands:
        for ref in refs:
            check(height(floor, left) < ref[1] < height(guard, left), "参考面移出入口")
        for x, h in samples:
            roof = min(height(s, x) for s in lines
                       if s[2] < x < s[3] and height(s, x) > height(floor, x))
            check(height(floor, x)+h == roof < height(guard, x), "实际间隙上沿错误")
            stats["指定列"] += 1
    return lines, bands, refs


def local(stats):
    lines, bands, refs = template(stats)
    supports = lines+refs
    excluded = {v for a, b, l, r, _ in bands for v in (l, r)}
    for (i, s), (j, t) in combinations(enumerate(supports), 2):
        if s[0] == t[0]:
            check(s[1] != t[1], "支撑重合")
            continue
        x = (s[1]-t[1])/(t[0]-s[0])
        excluded.add(x)
        check(all(height(q, x) != height(s, x)
                  for k, q in enumerate(supports) if k not in (i, j)), "支撑有三重交")
        stats["无第三支撑的交线"] += 1
    # 每根模板段的 y=1 顶点在段中点之上，另外两个顶点在 y=-1。
    sides = [(a, (s[2]+s[3])/2-a, s) for s in lines for a in s[2:]]
    starts = {a for a, _, _ in sides}
    check(len(starts) == len(sides) and not starts & excluded, "端点横标未分离")
    ends = starts | excluded
    width = min(abs(a-b) for a in starts for b in ends if a != b)/16
    delta = min(F(1, 16), width/(32*max(abs(m) for _, m, _ in sides)))
    high = 1 + max(abs(height(s, a+m*y))
                   for a, m, s in sides for y in [-1, 1])
    for a, m, s in sides:
        check(all(abs(a-e) > 2*width for e in excluded), "端点片中存在支撑交线")
        # 取高为正负 2H 的等腰挡片。竖坐标 H 处的半宽最小，等于底半宽的四分之一。
        for y in (-delta, delta):
            mid = a+m*y
            half = width/2
            check(a-width < mid-half < mid+half < a+width, "挡片出界")
            for u in (-high, 0, high):
                chord = half*(2*high-u)/(4*high)
                check(chord > width/16, "挡片横向内余量不足")
            stats["窄挡片"] += 1
        for floor, guard, left, right, _ in bands:
            if not left < a < right:
                continue
            # 对真实侧边沿 y 的两个端值作符号检查，整段由仿射性得到。
            for edge in (floor, guard):
                ends_y = [height(s, a+m*y)-height(edge, a+m*y)
                          for y in (-3*delta, 3*delta)]
                check(ends_y[0]*ends_y[1] > 0, "侧边穿过带界")
            check(height(s, a) < height(floor, a) or height(s, a) > height(guard, a),
                  "端点落入带内")
            check(abs(height(floor, left)) < high and abs(height(guard, right)) < high,
                  "端点挡片高度不够")
            for d in (-1, 0, 1):
                y0 = delta*d/8
                x = a+m*y0
                check(left < x < right, "参考层投影不在界线覆盖下")
                # 从切片内该列连到边的远端，直接复算穿过两片挡片的横标。
                for sign in (-1, 1):
                    for yp in (sign*2*delta, F(sign)):
                        r = (sign*delta-y0)/(yp-y0)
                        check(0 < r < 1 and (1-r)*x+r*(a+m*yp) == a+m*sign*delta,
                              "远端线段没有横穿挡片")
                        stats["远端阻挡"] += 1
            stats["薄层内的侧边排除"] += 1


def cross(p, q):
    a, b, c = p
    x, y, z = q
    return b*z-c*y, c*x-a*z, a*y-b*x


def dot(p, q):
    return sum(a*b for a, b in zip(p, q))


def outer(stats):
    # k=2 时取五组。各边的斜率也随组号改变，避免三个法向有关。
    lists = []
    for i in range(1, 6):
        group = [(F(1), F(i), F(1+i*i))]
        for z in (-1, 1):
            q = 2*i+z
            face = [(F(-2)+F(q, 137), F(-1)+F(i*i, 227), F(z)),
                    (F(2)+F(i, 89), F(-1)-F(q*q, 997), F(z)),
                    (F(q, 181), F(2)-F(i, 197), F(z))]
            for a, b in zip(face, face[1:]+face[:1]):
                check(dot(a, a) < 16 and a[0]*b[1]-a[1]*b[0] > 0, "外挡片大小或方向错误")
                normal = cross(a, b)
                check(16*normal[2]**2 > normal[0]**2 + normal[1]**2, "外挡片未覆盖圆盘")
                group.append(normal)
        lists.append(group)
    for three in combinations(lists, 3):
        for a, b, c in product(*three):
            det = dot(a, cross(b, c))
            check(det != 0, "不同三组的法向线性相关")
            # 单位法向的行列式至多为沿任一单位方向三个分量绝对值之和。
            check(det**2*10**28 > 9*dot(a, a)*dot(b, b)*dot(c, c), "跨组法向间距不足")
            stats["跨组三法向"] += 1


def main():
    stats = Counter()
    local(stats)
    outer(stats)
    print("窄挡片、支撑交线与外部方向核验通过。")
    for key, value in stats.items():
        print(key, value)


if __name__ == "__main__":
    main()
