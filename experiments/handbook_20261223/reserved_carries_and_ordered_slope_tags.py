"""复核 1740、1741 的连续段加法、斜率排序和二次项消去。"""

from fractions import Fraction
from itertools import combinations, product


def 连续段(位置):
    段 = []
    for 位 in sorted(位置):
        if not 段 or 段[-1][1] + 1 != 位:
            段.append([位, 位])
        else:
            段[-1][1] += 1
    return 段


def 核对预留位():
    样本数 = 加法数 = 分离数 = 0
    for 位数 in range(1, 5):
        for 位置 in combinations(range(1, 11), 位数):
            for 系数 in (1, 3, 7):
                长 = 0
                while 4**长 < 1000 * 位数 * 系数:
                    长 += 1
                可用 = {位 + j for 位 in 位置 for j in range(长 + 1)}
                段列 = 连续段(可用)
                分离数 += len(段列) > 1
                下限 = 1
                空间 = 1
                for 左, 右 in 段列:
                    增量 = 系数 * sum(4**(位 - 左) for 位 in 位置 if 左 <= 位 <= 右)
                    大小 = 4**(右 - 左 + 1)
                    assert 增量 * 4**长 <= 系数 * 大小
                    下限 *= 大小 - 增量
                    空间 *= 大小
                    for 初值 in (0, 1, 大小 - 增量 - 1):
                        for 位列 in product((0, 1), repeat=位数):
                            移动 = 系数 * sum(数 * 4**(位 - 左) for 数, 位 in zip(位列, 位置)
                                            if 左 <= 位 <= 右)
                            assert 0 <= 初值 + 移动 < 大小
                            加法数 += 1
                    末次 = 系数 * sum(4**(数 - 左) for 数 in 位置 if 左 <= 数 <= 右)
                    assert (大小 - 增量 - 1 + 末次) // 大小 == 0
                    assert (大小 - 增量 + 末次) // 大小 == 1
                assert 1000 * 下限 >= 999 * 空间
                样本数 += 1
    print("预留数字段与速度组合", 样本数, "含分离段", 分离数, "进位边界加法", 加法数)


def 核对行列式():
    # 令四条记录的第二个和式恒为零，第一个和式严格递增。
    记录 = [(i, i, i, i, -i) for i in range(1, 5)]
    和式 = [b + c + z - a for a, b, c, z, t in 记录]
    assert len(set(和式)) == len(记录)
    assert {f - a + t for f, (a, _, _, _, t) in zip(和式, 记录)} == {0}
    个数 = 0
    for r, (a, b, c, z, t) in enumerate(记录, 1):
        for 甲, 乙, 丙, 丁 in product((1, 3, 8, 19), repeat=4):
            A = 甲 * 4**a
            B = 乙 * 4**b
            C = 丙 * 4**c
            Z = 丁 * 4**z
            T = Fraction(4)**t
            缩放 = Fraction(1, 2**37)
            S = A + B + C
            W = r*S + 缩放*(A*A-C*C)/T
            横 = -T*Z
            纵 = -r*T*Z - 缩放*(A-B-C)*Z
            行列式 = S*纵 - W*横
            assert 行列式 == 缩放*(2*B*C+B*B)*Z
            assert 0 <= r + 缩放*A/T - W/S <= 缩放*(B+C)/T
            个数 += 1
    print("首码单射且次码恒定的记录", len(记录), "行列式及斜率差", 个数)


def 核对参照():
    # 同一粗指标 e 下按层递增。斜率扰动按层相隔八倍且小于 1/10。
    集合数 = 同号舍去 = 异号舍去 = 细码次数 = 0
    表 = [0, 2, 5, 6]
    层数 = 4
    行 = list(product(range(层数), range(4)))
    单位 = 10 * 8**层数
    斜率 = {(层, 序): 单位 * (序 + 1) + 8**层 * (序+1) for 层, 序 in 行}

    def 核(甲, 乙, 目标, 界):
        分子 = max(abs(斜率[目标] - 斜率[甲]), abs(斜率[目标] - 斜率[乙]))
        分母 = abs(斜率[甲] - 斜率[乙])
        assert 0 < 分母 and 分子 <= 界 * 分母

    for 掩码 in range(1, 1 << len(行)):
        选 = [项 for i, 项 in enumerate(行) if 掩码 >> i & 1]
        顶 = max(选)
        异 = [项 for 项 in 选 if 项[1] != 顶[1]]
        保留 = []
        if 异:
            次 = max(异)
            保留.extend(项 for 项 in 选 if 项[0] == 次[0])
            for 项 in 选:
                if 项[0] < 次[0]:
                    核(顶, 次, 项, 2 * (len(表)+1))
                    异号舍去 += 1
            选 = [项 for 项 in 选 if 项[0] > 次[0]]
        assert len({项[1] for 项 in 选}) <= 1
        保留.extend(选[-2:])
        for 项 in 选[:-2]:
            核(选[-1], 选[-2], 项, 2)
            同号舍去 += 1
        assert len({项[0] for 项 in 保留}) <= 3
        for 层 in range(层数):
            同层 = sorted(项 for 项 in 保留 if 项[0] == 层)
            for 项 in 同层[2:]:
                差 = 表[项[1]] - 表[同层[1][1]]
                assert 差 >= 项[1] - 同层[1][1]
                核(同层[0], 同层[1], 项, 4 * (1 + 差))
                细码次数 += 1
        集合数 += 1
    print("非空行子集", 集合数, "同记录、异记录舍去数及层内比较", 同号舍去, 异号舍去, 细码次数)


if __name__ == "__main__":
    核对预留位()
    核对行列式()
    核对参照()
