"""核对 1739 的边界块计数、分段指数及五项必要下界。"""

from fractions import Fraction
from itertools import combinations_with_replacement

分数 = Fraction


def 核对窗口():
    次数 = 边界取等 = 0
    for 端点 in combinations_with_replacement(range(7), 8):
        块列 = list(zip(端点[::2], 端点[1::2]))
        for 左, 右 in combinations_with_replacement(range(7), 2):
            相交 = [(甲, 乙) for 甲, 乙 in 块列 if 甲 <= 右 and 左 <= 乙]
            跨出 = [(甲, 乙) for 甲, 乙 in 相交 if 甲 < 左 or 乙 > 右]
            assert len(跨出) <= 2
            边界取等 += len(跨出) == 2
            for 容量 in (1, 3, 9):
                # 每块把出现次数分配到不同位置，余数留在左端。
                出现 = [[甲 + i % (乙 - 甲 + 1) for i in range(容量)]
                      for 甲, 乙 in 相交]
                窗内 = sum(左 <= 点 <= 右 for 列 in 出现 for 点 in 列)
                assert sum(map(len, 出现)) <= 窗内 + 2 * 容量
                次数 += 1
    print("窗口与块容量组合", 次数, "跨出两块的组合", 边界取等)


def 核对折点():
    第一 = 分数(3, 64)
    第二 = 分数(3, 13)
    取值 = {分数(i, 208) for i in range(417)} | {第一, 第二, 分数(1)}
    for v in 取值:
        各段 = (分数(167, 68) + 16 * v / 17,
              分数(42, 17) + 32 * v / 51,
              分数(5, 2) + v / 2, 2 + v)
        结果 = max(各段[3], min(各段[:3]))
        if v <= 第一:
            assert 结果 == 各段[0]
        if 第一 <= v <= 第二:
            assert 结果 == 各段[1]
        if 第二 <= v <= 1:
            assert 结果 == 各段[2]
        if 1 <= v:
            assert 结果 == 各段[3]
        if v == 分数(1, 2):
            assert 1 / (2 * 结果) == 分数(2, 11)
            assert 1 / (2 * (分数(167, 68) + v)) == 分数(34, 201)
        if v <= 1:
            # 取组数等于维数上限，由原不等式核对消元给出的边界。
            w = 结果 - 2 - v
            s = max(分数(1, 2), w + v)
            assert w + s <= 1 and 34 * w + 2 * v + 17 * s <= 24
            assert w + s == 1 or 34 * w + 2 * v + 17 * s == 24
    print("分段指数与边界", len(取值), "交点", 第一, 第二, 1)


def 核对消元():
    次数 = 0
    for Q in range(1, 27):
        for l in range(1, Q + 1):
            for s in range((l + 1) // 2, l + 1):
                for w in range(1, l - s + 1):
                    for v in range(s - w + 1):
                        if 34 * w + 2 * v + 17 * s > 2 * Q + 22 * l:
                            continue
                        assert 68 * w + 4 * v <= 31 * Q
                        assert 51 * w + 19 * v <= 24 * Q
                        assert 2 * w + v <= Q
                        下界 = max(w + 2 * s - l, l + 4 * w + 2 * v - 4 * s)
                        assert 下界 >= w and 下界 >= 3 * w + 2 * v - Q
                        assert 3 * 下界 >= 6 * w + 2 * v - Q
                        assert 下界 >= 8 * w + 2 * v - 3 * Q
                        assert 17 * 下界 >= 204 * w + 42 * v - 79 * Q
                        次数 += 1
    print("面积档五项下界的可行格点", 次数)


if __name__ == "__main__":
    核对窗口()
    核对折点()
    核对消元()
