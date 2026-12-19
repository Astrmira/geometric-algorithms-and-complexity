"""用有理数复核笔记 735 至 745 的读字、实际段和扩宽图。"""

from collections import Counter
from dataclasses import dataclass
from fractions import Fraction as F
from itertools import combinations, product
from math import comb
from random import Random


记录 = Counter()
数目 = 7
全体 = (1 << 数目) - 1
边框 = -800
底面 = -801


def 标签集(mask):
    return (i for i in range(数目) if mask >> i & 1)


def 子集(mask):
    j = mask
    while j:
        yield j
        j = (j-1) & mask


def 成位(i):
    return (1 << i) if i >= 0 else 0


@dataclass(frozen=True)
class 顶段:
    名字: int
    横标: F
    纵标: F


@dataclass(frozen=True)
class 读数:
    片: tuple
    原因: int
    竖切: bool

    @property
    def 字(self):
        return tuple(p.名字 for p in self.片)

    @property
    def 基(self):
        return self.片[-1].名字, self.原因, self.竖切


def 高(线, x):
    a, b = 线
    return a*x+b


def 交横标(l1, l2):
    return F(l2[1]-l1[1], l1[0]-l2[0])


class 图:
    """一切有限段在横标范围内与固定多边形相裁，另画端点整列。"""

    def __init__(self, rng, 类别, 方案):
        self.终点 = F(8201+rng.randrange(2500), 1000)
        self.原上 = [-j-1 for j in range(11)]
        # 常驻上沿为抛物线切线的下包络。
        变率 = 100000 + 3227*类别
        self.线 = {i: (-2*j*变率, j*j*变率) for j, i in enumerate(self.原上)}
        self.线[底面] = (0, -135*变率)
        self.范围 = {}
        self.截断 = {}
        for i, (a, b) in enumerate(方案):
            if rng.randrange(9) == 0:
                continue
            # 局部改动让同一标签在不同图中有不同的侧号和终止方式。
            if rng.randrange(5) == 0:
                a, b = rng.randrange(1, 15), -rng.randrange(5, 106)
            self.线[i] = (a*变率+rng.randrange(1, 1701), b*变率+rng.randrange(1, 3001))
            一 = F(rng.randrange(100, 6900)*10+i, 10000) if rng.randrange(6) == 0 else F(0)
            二 = F(rng.randrange(7000, 8140)*10+i, 10000) if rng.randrange(4) == 0 else self.终点
            self.范围[i] = (一, 二)
            if 一 > 0 or 二 < self.终点:
                self.截断[i] = 一 if 一 > 0 else 二
        self.结果 = [self.读(m) for m in range(全体+1)]
        self.名单 = [tuple(self.取实际(m, p) for p in obj.片[:-1])
                  for m, obj in enumerate(self.结果)]

    def 读(self, mask):
        上 = self.原上.copy()
        下 = [底面]
        r, 原因 = self.终点, 边框
        for i in 标签集(mask):
            if i in self.截断 and self.截断[i] < r:
                r, 原因 = self.截断[i], i
            if i in self.线 and not self.范围[i][0]:
                (上 if self.线[i][1] > 0 else 下).append(i)
        # 从起步到首道竖切，所有有效上支撑都须高于所有有效下支撑。
        竖切 = True
        for i in 上:
            for j in 下:
                if self.线[i][0] >= self.线[j][0]:
                    continue
                x = 交横标(self.线[i], self.线[j])
                if x < r:
                    r, 原因, 竖切 = x, j, False
        assert r > 0
        片 = []
        # 独立求出每条支撑实际取得下包络的闭区间。
        for i in 上:
            a, b = 0, r
            for j in 上:
                if i == j:
                    continue
                ai, bi = self.线[i]
                aj, bj = self.线[j]
                if ai == aj:
                    if bi > bj:
                        b = 0
                    continue
                交点 = F(bj-bi, ai-aj)
                if ai < aj:
                    a = max(a, 交点)
                else:
                    b = min(b, 交点)
            if a < b:
                片.append(顶段(i, b, 高(self.线[i], b)))
        片.sort(key=lambda p: p.横标)
        assert 片[0].名字 == -1 and 片[-1].横标 == r
        return 读数(tuple(片), 原因, 竖切)

    def 取实际(self, m, 点):
        过弦 = 偏低 = 0
        for i in 标签集(全体 ^ m):
            if i not in self.线:
                continue
            y0 = self.线[i][1]
            y1 = 高(self.线[i], 点.横标)-点.纵标
            if y0*y1 >= 0:
                continue
            x = 点.横标*y0/(y0-y1)
            a, b = self.范围[i]
            if a < x < b:
                过弦 |= 1 << i
                if y0 < 0:
                    偏低 |= 1 << i
            else:
                记录["仿射异号却无实际接触"] += 1
        return 过弦, 偏低

    def 核对封口基(self):
        比值和 = F(0)
        for m, obj in enumerate(self.结果):
            a, b, _ = obj.基
            基 = 成位(a) | 成位(b)
            点 = obj.片[-1]
            assert self.结果[基].基 == obj.基
            禁 = 0
            for i in 标签集(全体 ^ 基):
                加后 = self.结果[基 | (1 << i)].片[-1]
                if (加后.横标, 加后.纵标) != (点.横标, 点.纵标):
                    禁 |= 1 << i
            assert not m & 禁
            if m == 基:
                for n, 实见 in enumerate(self.结果):
                    assert (实见.基 == obj.基) == (n & 基 == 基 and not n & 禁)
                    记录["封口基充要条件"] += 1
                比值和 += F(1, 4)**基.bit_count() * F(3, 4)**禁.bit_count()
            # 从末片回扫，未揭示的标签按从右至左第一次进入上沿的实际位置登记。
            失败 = 0
            for k in range(len(obj.片)-1, 0, -1):
                当前, 先前 = obj.片[k], obj.片[k-1]
                for i in 标签集(全体 ^ (m | 禁 | 失败)):
                    if i not in self.线 or self.线[i][1] <= 0:
                        continue
                    右 = 高(self.线[i], 当前.横标) - 当前.纵标
                    左 = 高(self.线[i], 先前.横标) - 先前.纵标
                    if 右 > 0 > 左:
                        x = 交横标(self.线[i], self.线[当前.名字])
                        一, 二 = self.范围[i]
                        if not 一 < x < 二:
                            assert 一 >= 点.横标, (一, 二, x, 点, i)
                            记录["封口后才出现的段"] += 1
                            continue
                        失败 |= 1 << i
                名单, 负号 = self.名单[m][k-1]
                assert not 名单 & ~(失败 | 禁) and not 负号 & ~禁
                记录["反向回查包含"] += 1
        assert 比值和 == 1


def 公共长(字):
    n = 0
    for 组 in zip(*字):
        if len(set(组)) != 1:
            break
        n += 1
    return n


def 回读(结果, k):
    字 = [r.字 for r in 结果]
    长 = 公共长(字)
    候选 = list(字[0][max(0, 长-k-1):长])
    assert 长
    if any(len(w) == 长 for w in 字):
        末 = next(r for r in 结果 if len(r.片) == 长)
        候选.append(末.原因)
        方式 = "竖切" if 末.竖切 else "上下封口"
    else:
        候选.extend(sorted({w[长] for w in 字})[:2])
        方式 = "后继不同"
    assert len(候选) <= k+3
    return 候选, 方式


def 核对同步(组):
    极值 = []
    for m in range(全体+1):
        字 = [g.结果[m].字 for g in 组]
        最长 = 公共长(字)
        最大差 = 最大负 = 0
        尾表 = [0] * 13
        for l in range(1, 最长):
            数 = [g.名单[m][l-1] for g in 组]
            k = min(len(w)-l for w in 字)
            记录["共同换面"] += 1
            if len({len(w)-l for w in 字}) > 1:
                记录["尾长不一致"] += 1
            for i, (D, 负) in enumerate(数):
                最大负 = max(最大负, 负.bit_count())
                for j in range(k, len(尾表)):
                    尾表[j] = max(尾表[j], D.bit_count())
                任务 = [(负, 0, "负号"), (D, k, "短尾")]
                for j, (E, _) in enumerate(数):
                    if i == j:
                        continue
                    diff = D & ~E
                    最大差 = max(最大差, diff.bit_count())
                    任务.append((diff, 0, "差集"))
                for 名单, 缓冲, 类型 in 任务:
                    for 加 in 子集(名单):
                        改后 = [g.结果[m | 加] for g in 组]
                        候选, 方式 = 回读(改后, 缓冲)
                        assert any(成位(j) & 加 for j in 候选), (m, 加, i, l, 类型)
                        记录[类型+"非空放回"] += 1
                        if 方式 == "后继不同" and not any(成位(j) & 加 for j in 候选[:-2]):
                            记录["只由两个不同后继读到"] += 1
                        if 方式 != "后继不同" and 成位(候选[-1]) & 加:
                            记录["终止标签命中"+方式] += 1
        极值.append((最大差, 最大负, *尾表))
    for index, 序列 in enumerate(zip(*极值)):
        上限 = 5 if index < 2 else index-2+6
        for q in range(1, 数目+1):
            assert sum(comb(z, q) for z in 序列) <= len(序列)*上限**q
            记录["阶乘矩"] += 1


def 核对小表(组):
    # 删去可选竖切，并将实际名单最大处同删前结果比较。
    for g in 组:
        for m in range(全体+1):
            真 = g.结果[m]
            空 = {j: x for j, x in g.截断.items() if not 成位(j) & m}
            if not 空:
                continue
            q = min(空, key=空.get)
            截 = 空[q]
            if 截 >= 真.片[-1].横标:
                continue
            保留 = [p for p in 真.片 if p.横标 < 截]
            原表 = g.名单[m][:len(保留)]
            原值 = max((d.bit_count(), -i, d) for i, (d, _) in enumerate(原表)) if 原表 else None
            for 子 in 子集(全体 ^ m):
                if not 成位(q) & 子:
                    continue
                截后 = min(空[j] for j in 标签集(子) if j in 空)
                n = sum(p.横标 < 截后 for p in 真.片)
                表 = g.名单[m][:n]
                新值 = max((d.bit_count(), -i, d) for i, (d, _) in enumerate(表)) if 表 else None
                assert 原值 == 新值 and len(保留) == n
                记录["保留首道竖切与最大名单"] += 1


def 位置(A, B, P):
    return (B[0]-A[0])*(P[1]-A[1]) - (B[1]-A[1])*(P[0]-A[0])


def 四角值(顶, P):
    值 = []
    for A, B, C in combinations(顶, 3):
        总 = 位置(A, B, C)
        权 = (位置(B, C, P), 位置(C, A, P), 位置(A, B, P))
        if min(权) >= 0:
            值.append(sum(k*t[2] for k, t in zip(权, (A, B, C)))/总)
    return max(值)


def 核对两侧(rng):
    for a, b in product((-2, -1, 1, 2), (-2, 0, 1)):
        def 真(x, y):
            return min(4*y, 5+F(a, 4)*x-y, 12+F(b, 5)*x-4*y)

        def 远(x):
            return 4+F(x, 5)

        def 四角(u, v):
            return [(x, y, 真(x, y)) for x, y in
                    [(u, F(0)), (v, F(0)), (v, 远(v)), (u, 远(u))]]

        内, 外 = 四角(-1, 1), 四角(-2, 2)
        # 分别由四个三角形的重心坐标重建两个上壳。
        for i, j in product(range(-7, 8), range(12)):
            x = F(i, 7)
            y = 远(x)*F(j, 11)
            低 = 四角值(内, (x, y))
            高值 = 四角值(外, (x, y))
            assert 低 <= 高值 <= 真(x, y)
            if j in (0, 11):
                assert 低 == 高值 == 真(x, y)
            else:
                assert 高值 < 真(x, y)
            if 低 < 高值:
                记录["扩宽后严格抬高"] += 1
            记录["扩宽高度次序"] += 1

        for _ in range(1300):
            A, B, C = [F(rng.randint(-90, 90), 10) for _ in range(3)]
            def 符号(角):
                return [A*x+B*y+C-z for x, y, z in 角]

            def 相交(表):
                return min(表) < 0 < max(表)

            小, 大 = 符号(内), 符号(外)
            if 0 in 小+大:
                continue
            if 相交(小):
                assert 相交(大)
                记录["旧图接触到扩宽图"] += 1
            if 相交(大[:2]):
                continue
            左, 右 = 相交(大[::3]), 相交(大[1:3])
            assert 相交(大[2:]) == (左 != 右)
            assert 相交(大) == (左 or 右)
            if 左 and 右:
                assert 大[0]*大[1] > 0 and 大[2]*大[3] > 0 and 大[0]*大[2] < 0
                记录["双侧横贯"] += 1
            elif 左 or 右:
                记录["单侧与远端"] += 1
            记录["红侧奇偶"] += 1


def 主程序():
    rng = Random(381911)
    for _ in range(22):
        方案 = []
        for j in range(数目):
            if j % 4 != 3:
                方案.append((-rng.randint(5, 22), rng.randint(2, 21)))
            else:
                方案.append((rng.randint(1, 13), -rng.randint(8, 106)))
        组 = [图(rng, i, 方案) for i in range(3)]
        for g in 组:
            g.核对封口基()
        核对同步(组)
        核对小表(组)
    核对两侧(rng)
    for key in ["负号非空放回", "差集非空放回", "短尾非空放回", "终止标签命中竖切",
                "终止标签命中上下封口", "仿射异号却无实际接触", "扩宽后严格抬高", "双侧横贯"]:
        assert 记录[key] > 0
    for 名, 量 in sorted(记录.items()):
        print(f"{名}核对通过，共 {量} 项")


if __name__ == "__main__":
    主程序()
