"""用有理数复核横截面上的分隔费用及长侧线的读取规则。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from random import Random

计数 = Counter()


def 子集(全集):
    有序 = sorted(全集)
    for 数量 in range(len(有序) + 1):
        for 项 in combinations(有序, 数量):
            yield frozenset(项)


def 开段(数):
    排序 = sorted(set(数))
    return tuple((a+b)/2 for a, b in zip(排序, 排序[1:]))


def 分隔试验(面, 中心):
    """固定菱形开格，逐个截段施加两条完整端切。"""
    def 截高(i, y):
        左, 右, 常数, 斜率 = 面[i]
        if 左 <= y <= 右:
            return 常数 + 斜率*y
        return None

    def 包含锚点(i, y, z, 锚):
        左, 右, 常数, 斜率 = 面[i]
        if y < 左:
            return 0 <= 左
        if y > 右:
            return 0 >= 右
        assert y != 左 and y != 右 and z != 常数 + 斜率*y
        if not 左 <= 0 <= 右:
            return False
        return (锚-常数)*(z-常数-斜率*y) >= 0

    全集 = frozenset(range(len(面)))
    表 = tuple(子集(全集))
    源高 = {i: 截高(i, F(0)) for i in 全集}
    分界 = {F(0), F(30), 中心} | {z for z in 源高.values() if z is not None}
    代表 = tuple(sorted(分界)) + 开段(分界)
    竖秩 = {a: {i for i, z in 源高.items() if z is not None
                and z != 中心 and min(a, 中心) <= z <= max(a, 中心)}
           for a in 代表}
    列 = {F(1, 247): None}
    for i in 全集:
        for y in 面[i][:2]:
            for 移 in (-1, 1):
                列[y+F(移, 31)] = i

    for y, 源 in 列.items():
        高 = {i: 截高(i, y) for i in 全集}
        高 = {i: z for i, z in 高.items() if z is not None}
        底顶 = {abs(y), 30-abs(y)}
        assert all(min(底顶) < z < max(底顶) for z in 高.values())
        标准点 = 开段(底顶 | set(高.values()))
        收费 = {(z, a): {i for i in 全集 if not 包含锚点(i, y, z, a)}
              for z in 标准点 for a in 代表}
        for z in 标准点:
            费 = {}
            for T in 表:
                费[T] = min(len(T & 竖秩[a]) + len(T & 收费[z, a]) for a in 代表)
                for i in T:
                    assert 0 <= 费[T] - 费[T-{i}] <= 2
                    计数["单张放回"] += 1
                    if 费[T] - 费[T-{i}] == 2:
                        计数["两项均涨"] += 1
            if 源 is not None:
                for T in 表:
                    if 源 in T:
                        continue
                    # 把一个指定原边升真，允许证据费另外增加一。
                    assert 1+费[T | {源}] <= 3+费[T]
                    计数["纯边升真"] += 1
        for a in 代表:
            for j, u in enumerate(标准点):
                for v in 标准点[j+1:]:
                    夹 = {i for i, z in 高.items() if u < z < v}
                    同锚例外 = {i for i in 夹 if 源高[i] == a or 0 in 面[i][:2]}
                    assert 夹 <= 收费[u, a] | 收费[v, a] | 同锚例外
                    计数["同锚两间隙"] += 1
            for z in 标准点:
                for i in 全集:
                    if any(min(y, 0) < b < max(y, 0) for b in 面[i][:2]):
                        assert i in 收费[z, a]
                        计数["严格夹入端切"] += 1


def 验证分隔():
    # 另取源在开格以下的例子。格为 (-1,5)×(0,20)，源高为 -2，
    # 支撑为 z=2y-1，截段两自由端在格的左右之外，目标列 y=2。
    # 固定底面在源列贡献一。放回截段时它还可能分隔所有锚点。
    for z in map(F, (1, 2, 4, 5)):
        成本 = []
        for 在场 in (False, True):
            成本.append(min(1 + 在场*int(-2 < -1 <= a)
                          + 在场*int((a+1)*(z-3) < 0) for a in (0, 10, 20)))
        assert 成本[1]-成本[0] == 1+int(z < 3)
        if 成本[1]-成本[0] == 2:
            计数["两项均涨"] += 1
    随机 = Random(778)
    for 次 in range(6):
        端点 = 随机.sample(range(-9, 10), 12)
        面 = []
        for i in range(6):
            左, 右 = sorted(端点[2*i:2*i+2])
            面.append((左, 右, F(11+i)+F(次, 97),
                      F(随机.randrange(-16, 17), 101)))
        分隔试验(面, F(27, 2))


def 高度(面, i, x, y):
    a, b, c = 面[i]
    return a*x + b*y + c


def 支撑集(变体, 随机):
    """指定两张侧图的一维换面表，逐差得到同一组空间仿射式。"""
    面 = {-1: (0, F(0), F(0))}
    for j in range(14):
        if j < 4:
            左 = F(2*j+1, 2)
            右 = 左 + F(随机.randrange(-5, 6), 1000)
        else:
            左 = F(8) + F(j-4, 12)
            右 = F(4) + F(j-4, 6)
            if 变体 == 1:
                左 = 右 + F(随机.randrange(-12, 13), 1000)
            if 变体 == 2:
                左 += F(9-j, 3)
        a, b, c = 面[-1-j]
        面[-2-j] = (a-2, b+2*(右-左), c+2*左)
    for i in range(7):
        j = 随机.randrange(3)
        a, b, c = 面[-1-j]
        斜 = F(2*i+1, 7)
        降 = F(随机.randrange(1, 16), 500)
        左 = c + 斜*F(2*j+1, 2) - 降
        偏 = F(随机.randrange(-5, 6), 1000)
        面[i] = (a-斜, b+偏, 左)
    return 面


def 扫描(面, T, y):
    """按斜率递减维护下包络。零长度区间不算一步。"""
    栈 = []
    for i in sorted(T, key=lambda j: -面[j][0]):
        while 栈:
            j, 起点 = 栈[-1]
            交 = (高度(面, i, 0, y)-高度(面, j, 0, y))/(面[j][0]-面[i][0])
            if 交 > 起点:
                break
            栈.pop()
        栈.append((i, 交 if 栈 else F(0)))
    assert 栈[0][0] == -1
    return [(i, x) for i, x in 栈 if x < 10]


def 拼接(面, T):
    表 = [扫描(面, T, y) for y in (F(0), F(1))]
    同 = []
    for (i, 左), (j, 右) in zip(*表):
        if i != j:
            break
        同.append((i, 左, 右))
    末 = {同[-1][0]}
    for 图 in 表:
        if len(图) > len(同):
            末.add(图[len(同)][0])
    return 同, 末, 表[1]


def 穿弦(面, T, 线):
    i, 左, 右 = 线
    return frozenset(j for j in set(面)-T
                     if all(高度(面, j, 0, y) > 0 and
                            高度(面, j, x, y) < 高度(面, i, x, y)
                            for y, x in ((F(0), 左), (F(1), 右))))


def 读取(表, p, 步, 横差, 用方向):
    同, 末, _ = 表
    报告 = 末 | {i for i, _, _ in 同[-步-4:]}
    for j, (_, 左, 右) in enumerate(同[1:]):
        if 右 >= p or (用方向 and 右+横差 <= 左):
            报告.update(i for i, _, _ in 同[max(0, j-步-2):j+2])
            return 报告
    return 报告


def 验证长侧():
    随机 = Random(783)
    for 次 in range(12):
        面 = 支撑集(次 % 3, 随机)
        常驻 = frozenset(i for i in 面 if i < 0)
        表 = {B: 拼接(面, 常驻 | B) for B in 子集(range(7))}
        y, 横差 = F(1, 10), F(1, 5)
        缓存 = set()
        for B, (同, 末, 侧) in 表.items():
            T = 常驻 | B
            内 = 扫描(面, T, y)
            for l, (i, 左, 右) in enumerate(同[1:], 1):
                if 左 >= 右+横差:
                    break
                s = 左*(1-y) + 右*y
                assert 内[l] == (i, s)
                候选 = 穿弦(面, T, 同[l])
                if not 候选:
                    continue
                for p in (F(17, 5), F(13, 2)):
                    # 真实横标是 x + 横差*y。内线终点和探针截点横标相同。
                    止 = p+横差*(1-y)
                    if p <= 右 or 止 <= s:
                        continue
                    步 = sum(s <= x < 止 for _, x in 内)
                    侧步 = sum(右 <= x < p for _, x in 侧)
                    assert 步 >= 1 and 侧步 >= 1
                    for J in 子集(候选):
                        if not J:
                            continue
                        新 = 表[B | J]
                        报告 = 读取(新, p, 步, 横差, True)
                        assert 报告 & J and len(报告) <= 2*步+24
                        assert 读取(新, p, 侧步, 横差, False) & J
                        计数["横标终点放回"] += 1
                        if len(J) >= 2:
                            计数["多张同时放回"] += 1
                        if 侧步 >= 步+6:
                            计数["侧线多走至少六片"] += 1
                        if not 读取(新, p, 步, 横差, False) & J:
                            计数["删方向信号后遗漏"] += 1
                        # 直接在内线单独重算高度，核对每道新接线的交点。
                        if (B | J, s, i, 止) in 缓存:
                            continue
                        缓存.add((B | J, s, i, 止))
                        for k, a, b in 新[0][1:]:
                            x = a*(1-y)+b*y
                            z = 高度(面, k, x, y)
                            assert z < 高度(面, i, s, y) or x < s
                            if x > 止:
                                break
                            assert z == min(高度(面, h, x, y) for h in T | J)
                            计数["内线支撑核对"] += 1


if __name__ == "__main__":
    验证分隔()
    验证长侧()
    for 名称 in ("两项均涨", "多张同时放回", "侧线多走至少六片", "删方向信号后遗漏"):
        assert 计数[名称] > 0, 名称
    for 名称, 次数 in 计数.items():
        print(f"{名称}通过 {次数:,} 项")
