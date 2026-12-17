"""用有理数生成笔记 321 的多层表，复核严格胜者、真换线和 322 的射线。"""

from argparse import ArgumentParser
from collections import Counter
from dataclasses import dataclass
from fractions import Fraction as F
from itertools import combinations

from verify_local_cuttings import check


@dataclass
class Table:
    slope: list
    # 每项依次为时刻、是否为端口和字母表。一次查询只列一个胜者。
    events: list

    def ports(self):
        return [(x, group) for x, launch, group in self.events if launch]

    def starts(self):
        return {v: x for x, group in self.ports() for v in group}

    def lasts(self):
        return {v: j for j, (_, _, group) in enumerate(self.events) for v in group}

    def scale(self):
        h = self.events[-1][0]
        self.events = [(x/h, launch, group) for x, launch, group in self.events]

    def margin(self):
        # 同时控制先后顺序与指定胜者的严格余量。
        start, last = self.starts(), self.lasts()
        gap = F(1, 4)
        live = set()
        for j, (x, launch, group) in enumerate(self.events):
            if j:
                left = self.events[j-1][0]
                check(0 < left < x, "事件先后错误")
                gap = min(gap, (x-left)/(4*x))
            if launch:
                live.update(group)
            else:
                v, = group
                check(v in live, "指定字母不在场")
                val = self.slope[v]*(x-start[v])
                for u in live - {v}:
                    diff = self.slope[u]*(x-start[u]) - val
                    check(diff > 0, "冻结查询的比较不严格")
                    gap = min(gap, diff/(4*(self.slope[v]*start[v] + self.slope[u]*start[u])))
            live.difference_update(v for v in group if last[v] == j)
        check(not live, "结束时仍有字母未退场")
        return gap

    def verify(self, d, target, eta, scale, stats):
        count = Counter(v for _, _, group in self.events for v in group)
        check(all(count[v] == d for v in range(len(self.slope))), "出现次数不一致")
        check(len(self.starts()) == sum(len(g) for _, g in self.ports()) == len(self.slope),
              "字母未唯一发射")
        for j, (x, launch, group) in enumerate(self.events):
            if not launch:
                continue
            check(len(group) == len(target), "端口宽度不合")
            for i, v in enumerate(group):
                check(0 < self.slope[v] and abs(self.slope[v]-target[i]) < eta, "斜率吻合失败")
            if j:
                check(self.events[j-1][0] * scale < x, "前方倍数间距不足")
            if j+1 < len(self.events):
                check(self.events[j+1][0] > x * scale, "后方倍数间距不足")
        check(self.margin() > 0, "比较没有正扰动余量")
        stats["递归表"] += 1
        stats["端口"] += len(self.ports())
        stats["冻结查询"] += len(self.events)-len(self.ports())


def small(x):
    """返回严格小于正有理数的二次幂，避免无关的分母累乘。"""
    check(x > 0, "必须给正余量")
    return F(1, 2 ** max(1, x.denominator.bit_length()-x.numerator.bit_length()+2))


def construct(d, target, eta, scale, stats, singleton_ports=2):
    m = len(target)
    check(all(a < b for a, b in zip(target, target[1:])), "目标斜率次序有误")
    if d == 1 or m == 1:
        events = []
        x = F(1)
        # 宽度一的基例可增加独立组，用较小整数核验嵌套长行。
        groups = singleton_ports if m == 1 and d > 1 else 2
        for i in range(groups):
            events.append((x, True, tuple(range(i*m, i*m+m))))
            for _ in range(d-1):
                x *= 2*scale
                events.append((x, False, (i,)))
            x *= 2*scale
        table = Table(target*groups, events)
    else:
        high = target[-1]
        prev = target[-2]
        lower = (high+prev)/2
        alpha = min(eta, (high-prev)/3)
        inner = construct(d, target[:-1], alpha, max(5*scale, 3*high/(high-lower)), stats, singleton_ports)
        inner.scale()
        times = [x for x, _ in inner.ports()]
        eps = small(inner.margin())
        delta = small(min(eta/3, high/(10*scale), eps*high/32))
        err = small(min(eps*times[0]/16, min(b-a for a,b in zip(times,times[1:]))/3))
        outer = construct(d-1, times, err, 128*scale*high/(delta*times[0]), stats, singleton_ports)
        xi = small(min(eps/16, outer.margin()/8))
        slopes = [high+delta*a for a in outer.slope]
        events = []
        for t, launch, group in outer.events:
            if not launch:
                events.append((t, False, group))
                continue
            offset = len(slopes)
            slopes.extend(inner.slope)
            h = delta*t/high
            current = iter(group)
            for x, port, letters in inner.events:
                row = tuple(offset + i for i in letters)
                if port:
                    v = next(current)
                    a = outer.slope[v]
                    s = h*a*(1-xi*a)/(1+delta*a/high)
                    check(abs(s/h-x) < eps*x, "新起点超出内表的稳定区间")
                    check((high+delta*a)*s == delta*t*a*(1-xi*a), "平移截距不合")
                    events.append((s, True, row+(v,)))
                else:
                    events.append((h*x, False, row))
            for v in reversed(group):
                events.append((t*(1-2*xi*outer.slope[v]), False, (v,)))
        table = Table(slopes, events)
    table.verify(d, target, eta, scale, stats)
    return table


def switches(table, stats):
    # 给同一端口的字母稍微错开起点，右端点各在最后一次查询之后。
    starts, last = table.starts(), table.lasts()
    count = len(starts)
    eps = small(table.margin())/(count+2)
    lines = []
    for i in range(count):
        s = starts[i]*(1+eps*(i+1))
        j = last[i]
        x = table.events[j][0]
        next_time = table.events[j+1][0] if j+1 < len(table.events) else x*2
        end = (x+next_time)/2
        lines.append((s, end, table.slope[i]))
    for j, (x, launch, row) in enumerate(table.events):
        if launch:
            continue
        active = {v for v, (s, b, _) in enumerate(lines) if s < x < b}
        check(active == {v for v in range(count) if starts[v] < x and last[v] >= j}, "扰动后在场表改变")
        v, = row
        height = lines[v][2]*(x-lines[v][0])
        check(all(height < lines[w][2]*(x-lines[w][0]) for w in active-{v}), "扰动后严格胜者改变")
    critical = set()
    ends = {x for s, b, _ in lines for x in (s, b)}
    for i, j in combinations(range(count), 2):
        s, b, a = lines[i]
        u, v, c = lines[j]
        if a == c:
            continue
        x = (a*s-c*u)/(a-c)
        if x in ends or not (s < x < b and u < x < v):
            continue
        z = a*(x-s)
        if any(h*(x-t) <= z for k,(t,y,h) in enumerate(lines)
               if k not in (i, j) and t <= x <= y):
            continue
        check(z == c*(x-u) and z > 0, "相交坐标错误")
        # 单独用射线方程测试变换后的交点及上方可达性。
        first, second = x/z, 1/z
        for k,(t, y, h) in enumerate(lines):
            if k in (i, j):
                check(first == t*second+1/h and second > 1/(h*(y-t)), "射线不含指定交点")
            if x > t:
                along = 1/(h*(x-t))
                check(along <= second or along < 1/(h*(y-t)), "通向无穷远的开射线有障碍")
        critical.add((x, z))
    stats["生成线段"] += count
    stats["真换线"] += len(critical)
    stats["最大坐标位数"] = max(stats["最大坐标位数"],
                              *(max(f.numerator.bit_length(), f.denominator.bit_length())
                                for line in lines for f in line))


def main():
    parser = ArgumentParser(description="核验同直线起点的递归表及其射线变换")
    parser.add_argument("--deep", action="store_true", help="加测深度五，整数位数较大会耗时较长")
    args = parser.parse_args()
    stats = Counter()
    pairs = [(2, 2), (2, 3), (2, 4), (3, 2), (4, 2)]
    if args.deep:
        pairs.append((5, 2))
    for d, m in pairs:
        for divisor in [2, 1024]:
            target = [1+F(j, divisor) for j in range(1, m+1)]
            table = construct(d, target, F(1, divisor*16), F(4), stats)
            switches(table, stats)
    check(stats["真换线"] > 0, "未出现真换线")
    print("同直线起点、严格胜者及射线核验通过。")
    for key, value in stats.items():
        print(key, value)


if __name__ == "__main__":
    main()
