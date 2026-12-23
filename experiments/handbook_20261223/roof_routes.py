"""笔记 932。穷举记录最低点，核对仿射平面和真实四角弦的逐次传递。"""
from fractions import Fraction
from itertools import product


def check(ok, message):
    if not ok:
        raise ArithmeticError(message)


def drops(heights, initial):
    """从第一个柱高向右，记录每次被迫换端的接缝。"""
    current = initial
    ans = []
    for seam, new in enumerate(heights[1:], 1):
        if new < current:
            ans.append((seam, current, new))
            current = new
    return ans


def discrete():
    count = jumps = 0
    for size in range(1, 8):
        for heights in product(range(1, 6), repeat=size):
            for level in range(1, heights[0]+1):
                path = drops(heights, level)
                oracle = [(j, min((level, *heights[:j])), heights[j])
                          for j in range(1, size)
                          if heights[j] < min((level, *heights[:j]))]
                check(path == oracle, "下降点与独立前缀最小值不符")
                check(sum(v-u for _, v, u in path) == level-min(level, min(heights)),
                      "截短总高度未守恒")
                count += 1
                jumps += len(path)
    for h in (10, 100, 1000, 10**6):
        check(len(drops((2*h, h), 2*h-1)) == 1, "大落差被拆成多次")
    return count, jumps


def geometry():
    """各列为单位宽，真屋面在整数高度 y 取 -y²，行内插值。"""
    counts = {s:0 for s in ("初始", "蓝线", "负端", "换弦", "末端", "连续换弦")}
    for heights in product(range(1, 6), repeat=4):
        for a, b, c in product((-5, -2, 0, 2, 4), (-3, -1, 0, 1, 3),
                               (-19, -11, -5, -3, -1)):
            # 选用足以覆盖所有开格的一个真片，投影三角形的直角顶点为 (-1,-1)。
            def gap(x, y):
                return a*y+b*x+c+y*y

            def chord(x, top):
                # 空间线段 z=-top*y 与 g=a*y+b*x+c 的精确交点。
                den = a+top
                y = Fraction(-(b*x+c), den)
                z = -top*y
                check(0 < y < top and z == a*y+b*x+c, "交点不在弦开部")
                check(x > -1 and y > -1 and x+y < 12, "接点离开了真三角片")
                check(-100 < z <= -y*y, "接点没有留在同一闭格")
                low = y.numerator//y.denominator
                true = -low**2-(2*low+1)*(y-low)
                check(z <= true, "接点穿出真实分段屋面")
            for u in range(1, heights[0]+1):
                if gap(0, u) <= 0:
                    continue
                counts["初始"] += 1
                chord(0, u)
                changes = 0
                for j in range(1, 5):
                    # 在先前的整蓝段上若已等高，直接按该段收费。
                    if gap(j, 0) >= 0 or gap(j, u) <= 0:
                        check(any(gap(j-1, y)*gap(j, y) <= 0 for y in (0, u)),
                              "横贯中断却没有真实蓝线见证")
                        counts["蓝线"] += 1
                        break
                    chord(j, u)
                    if j == 4:
                        counts["末端"] += 1
                        break
                    h = heights[j]
                    if h >= u:
                        continue
                    # 在对岸的完整排中继续看两条线，包括较短列以外的旧正线。
                    if any(gap(j, y)*gap(j+1, y) <= 0 for y in (h, u)):
                        counts["蓝线"] += 1
                        break
                    if gap(j, h) < 0:
                        check(max(gap(x, h) for x in (j, j+1)) < 0
                              and min(gap(x, u) for x in (j, j+1)) > 0,
                              "对岸负端名单缺少同排的正线")
                        counts["负端"] += 1
                        break
                    chord(j, h)
                    changes += 1
                    counts["换弦"] += 1
                    u = h
                if changes >= 2:
                    counts["连续换弦"] += 1
    check(counts["初始"] == sum(counts[k] for k in ("蓝线", "负端", "末端")),
          "一个出发标记未获支付")
    check(all(counts.values()), "存在未覆盖的换弦分支")
    return counts


if __name__ == "__main__":
    print("单向首行路径数与有效换端数", *discrete())
    print("真平面、分段屋面与四角弦的各分支计数", geometry())
