"""用有理数检查笔记 449–451 的整行在场、端点竖线、带宽和三点比较。"""

from argparse import ArgumentParser
from collections import Counter
from fractions import Fraction as F
from itertools import combinations

import verify_grounded_envelope as grounded
from verify_grounded_envelope import construct, small
from verify_local_cuttings import check


def row_events(table):
    # 这份生成器中同一新行取样的时刻之比小于二，异行另验字母和全段。
    events = []
    for time, port, names in table.events:
        if (not port and events and not events[-1][0]
                and time < 2 * events[-1][1][0][0]):
            events[-1][1].append((time, names))
        else:
            events.append((port, [(time, names)]))
    starts = table.starts()
    last = {name: i for i, (_, items) in enumerate(events)
            for _, names in items for name in names}
    ends = []
    for name in range(len(table.slope)):
        i = last[name]
        current = events[i][1][-1][0]
        after = events[i+1][1][0][0] if i+1 < len(events) else 4*current
        ends.append((current+after)/2)
    return events, starts, ends


def values(table, events, starts, ends, stats):
    lines = [(a, a*starts[v], -1/starts[v], -1/ends[v])
             for v, a in enumerate(table.slope)]
    check(all(a+b*lo == 0 and lo < hi < 0 for a, b, lo, hi in lines), "起点或终点不合")
    strips = []
    endpoints = sorted({y for _, _, lo, hi in lines for y in (lo, hi)})
    for port, items in events:
        if port:
            continue
        marks = []
        for time, (v,) in items:
            y = -1/time
            a, b, lo, hi = lines[v]
            x = a+b*y
            check(lo < y < hi and x > 0, "胜者不在真段上")
            check(all(i == v or not u <= y <= w or x < s+t*y
                      for i, (s, t, u, w) in enumerate(lines)), "留到行尾破坏严格胜者")
            marks.append((x, y, v))
        stats["整行保留后复核的查询"] += len(marks)
        if len(marks) < 3:
            continue
        check(all(a[0] < b[0] and a[1] < b[1] for a, b in zip(marks, marks[1:])),
              "取样点次序不合")
        first, final = marks[0][1], marks[-1][1]
        before = max(t for t in endpoints if t < first)
        after = min(t for t in endpoints if t > final)
        low = (before+first)/2
        high = final + small(min((after-final)/4, (final-low)/4096, (final-marks[-2][1])/256))
        check(not any(low <= y <= high for y in endpoints), "端点落入闭带")
        check(all(high-y < (high-low)/128 for _, y, _ in marks), "原带取样离带顶过远")
        check(not strips or strips[-1][1] < low, "带高度重叠")
        active = {v for v, (_, _, lo, hi) in enumerate(lines) if lo < low < high < hi}
        for x, y, v in marks:
            check(v in active, "胜者没有覆盖整带")
            check(y == max((x-lines[t][0])/lines[t][1] for t in active),
                  "逆函数取大失配")
        strips.append((low, high, marks, active))
    return lines, strips


def strict_chords(samples, c, stats):
    for first, middle, last in combinations(samples, 3):
        a, b, d = first[0], middle[0], last[0]
        check(a < b < d, "弦比较横标未严格递增")
        check((d-b)*first[1]+(b-a)*last[1] < c*(d-a)*middle[1], "三点分离不足")
        stats["严格三点比较"] += 1


def verify(d, m, stats, groups=2):
    target = [F(1)+F(j, 16) for j in range(1, m+1)]
    table = construct(d, target, F(1, 256), F(64), Counter(), singleton_ports=groups)
    events, starts, ends = row_events(table)
    lines, strips = values(table, events, starts, ends, stats)
    c = F(1, 4)
    cap = F(4)
    check(2*max(a for a, _, _, _ in lines) < cap, "射影参数太小")
    base = 1/cap
    segments = []
    for a, b, lo, hi in lines:
        stop = 1/(cap-a-b*hi)
        slope = (a-cap)/b
        intercept = 1/b
        check(base < stop < 2*base and slope < 0, "线段不在公共区间")
        check(slope*base+intercept == -lo*base and slope*stop+intercept == -hi*stop,
              "端点射影不合")
        segments.append((stop, slope, intercept))
    slopes = sorted(-u for lo, hi, _, _ in strips for u in (lo, hi))
    check(len(set(slopes)) == len(slopes), "界线斜率重合")
    # 把每条界线在竖直方向上的移动限制到端点和严格取样余量以内。
    margin = base*min(slopes)/8
    for low, high, marks, _ in strips:
        for _, _, start, end in lines:
            for y in (start, end):
                margin = min(margin, base*abs(y-low)/8, base*abs(y-high)/8)
        margin = min(margin, base*min(high-y for _, y, _ in marks)/256)
    rho = small(margin*min(slopes))
    roots = [rho/a**2 for a in slopes]
    check(all(0 < b < a < base/2 for a, b in zip(roots, roots[1:])), "参考线次序错误")
    for low, high, marks, active in strips:
        floor, guard = -high, -low

        def walls(x):
            return floor*x-rho/floor, guard*x-rho/guard

        left = (rho/floor**2 + rho/guard**2)/2
        check(walls(left)[0] < 0 < walls(left)[1], "通道没有穿过参考线")
        width = walls(base)[1]-walls(base)[0]
        check(width > 0, "公共列无正宽")
        for v, (stop, slope, intercept) in enumerate(segments):
            # 端点在闭带外。跨带者从上向下贯穿，未跨带者两端同侧。
            signs = []
            for x in (base, stop):
                u, w = walls(x)
                z = slope*x+intercept
                check(z < u or w < z, "竖线起点在带内")
                signs.append(z > w)
                stats["外部端点"] += 1
            check((signs == [True, False]) if v in active else signs[0] == signs[1],
                  "真实截段同跨带名单不合")
        raw = []
        new = []
        for x0, y0, v in marks:
            raw.append((x0, high-y0))
            x = 1/(cap-x0)
            z = -y0*x
            u, w = walls(x)
            check(base < x < segments[v][0] and u < z < w, "取样点落在带外")
            check(z == segments[v][1]*x+segments[v][2], "取样支撑不合")
            check(all(s*x+t > u for i, (_, s, t) in enumerate(segments) if i in active),
                  "真通道提前收口")
            check(all(i == v or x > stop or s*x+t < u or s*x+t > z
                      for i, (stop, s, t) in enumerate(segments)), "真间隙被其他线段切断")
            check((z-u)*32 < width, "不在指定收窄尾部")
            new.append((x, z-u))
            stats["实穿尾部列"] += 1
        strict_chords(raw, c, stats)
        strict_chords(new, c, stats)
    stats["输入字母"] += len(segments)
    stats["实穿通道"] += len(strips)


def main():
    global F
    parser = ArgumentParser(description="核验逐行逆坐标和实际穿过的凸通道")
    parser.add_argument("--deep", action="store_true", help="增加第三层嵌套，建议安装 gmpy2 加快有理数运算")
    args = parser.parse_args()
    try:
        from gmpy2 import mpq
    except ImportError:
        if args.deep:
            print("使用标准库有理数，第三层嵌套的整数位数很大，可能用时较长。")
    else:
        F = grounded.F = mpq
    stats = Counter()
    for m in (3, 4, 5):
        verify(2, m, stats)
    if args.deep:
        # 宽度一时用三枚独立端口，让第三层同时出现新增三元行及继承的长行。
        verify(3, 2, stats, groups=3)
    check(stats["严格三点比较"] > 100, "未形成足够的长行")
    print("逆函数、整行存活、端点竖线和实穿尾部核验通过。")
    for key, value in stats.items():
        print(key, value)


if __name__ == "__main__":
    main()
