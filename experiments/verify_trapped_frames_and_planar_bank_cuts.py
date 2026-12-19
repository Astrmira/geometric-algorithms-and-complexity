"""以球面切片及圆周非交叉配对独立检查围框和逐岸计数。"""

from collections import Counter, defaultdict
from functools import cache
from itertools import combinations, product

计数 = Counter()


def 避球面(p, q, 中心, 七倍平方):
    """线段上二次式最小值按有理数作比较，返回所在开区的符号。"""
    a = tuple(x-y for x, y in zip(p, 中心))
    b = tuple(x-y for x, y in zip(q, 中心))
    d = tuple(x-y for x, y in zip(b, a))
    A = sum(x*x for x in a)
    B = sum(x*x for x in b)
    D = sum(x*x for x in d)
    s = -sum(x*y for x, y in zip(a, d))
    if 7*max(A, B) < 七倍平方:
        return -1
    if 0 < s < D:
        return int(7*(A*D-s*s) > 七倍平方*D)
    return int(7*min(A, B) > 七倍平方)


def 围框():
    # 真面 z=0、z=1+y、z=1-y。投影三角形的三顶点为 (-10,0)、(10,80)、(10,-80)。
    # 每个 x 处沿 y 的原边在 z=-3，另外一条原边沿 (0,1,2) 穿过原点。
    for t in range(1, 9):
        for a, b, c, r in product(range(-3, 4), range(-2, 3), range(2), range(1, 21)):
            心 = (a, b, c)
            平 = 3*r+1
            符 = {}

            def 真端(x, y, 斜, 截):
                return any(避球面((x, y, 0), (x, z, 斜*z+截), 心, 平)
                           for z in (-4*(x+10), 4*(x+10)))

            for x in range(-t, t+1):
                if not x:
                    continue
                if all(真端(x, y, 0, 0) and 真端(x, y, -y, 1) for y in (-1, 1)):
                    s = 避球面((x, -1, 0), (x, 1, 0), 心, 平)
                    if s:
                        符[x] = s
                    else:
                        计数["两端近而中间遇球面"] += 1
            计数["围框"] += 1
            if not 符 or min(符) >= 0 or max(符) <= 0:
                assert 2*t-len(符) >= t
                计数["单侧无好门"] += 1
                continue
            左 = max(x for x in 符 if x < 0)
            右 = min(x for x in 符 if x > 0)
            if any(not 避球面((左, y, 0), (右, y, 0), 心, 平) for y in (-1, 1)):
                计数["岸有离开点"] += 1
                continue
            assert 符[左] == 符[右]
            值 = 7*(a*a+b*b+c*c)-平
            if 值*符[左] > 0:
                计数["原点与框在同室"] += 1
            else:
                # 支撑平面内整个闭圆盘被严格围住。
                assert 符[左] == 1 and 左 < a < 右 and -1 < b < 1
                assert 0 <= 平-7*c*c < 7*min(a-左, 右-a, 1-b, b+1)**2
                计数["被困的补集分支"] += 1


@cache
def 匹配(lo, hi):
    if lo == hi:
        return ((),)
    return tuple(((lo, j),) + L + R for j in range(lo+1, hi, 2)
                 for L in 匹配(lo+1, j) for R in 匹配(j+1, hi))


def 平面切开():
    for n in range(1, 6):
        for 弧 in 匹配(0, 2*n):
            # 按每条弧分出的两侧记录边界开间隔所属的小片。
            片 = [sum(1 << j for j, (a, b) in enumerate(弧) if a <= k < b)
                 for k in range(2*n)]
            assert len(set(片)) == n+1
            for 断 in range(1, 1 << (2*n-1)):
                岸 = [(断 & ((1 << k)-1)).bit_count() for k in range(2*n)]
                if any(岸[x] == 岸[y] for x, y in 弧):
                    continue
                d = 岸[-1]+1
                表 = defaultdict(list)
                for x, y in 弧:
                    表[岸[x], 岸[y]].append((x, y))
                # 每个连续同岸对的两弧之间可以放一个孔。
                袋 = {}
                for p, 项 in 表.items():
                    for (x, y), (u, v) in zip(项, 项[1:]):
                        assert x+1 == u and v+1 == y
                        assert 片[x] == 片[v] and 片[x] not in 袋
                        袋[片[x]] = p
                小岸 = Counter(片)
                原端 = Counter()
                for k in range(2*n):
                    if 岸[k] != 岸[(k+1) % (2*n)]:
                        小岸[片[k]] += 1
                        原端[片[k]] += 2
                assert sum(小岸.values()) == d+2*n and min(小岸.values()) >= 2
                for j in 小岸:
                    if 小岸[j] == 2 and not 原端[j]:
                        assert j in 袋
                for h in range(len(袋)+1):
                    for 取孔 in combinations(袋, h):
                        组 = [*表, *(袋[p] for p in 取孔)]
                        超 = Counter(x for g in 组 for x in g)
                        assert len(组) <= 2*d-3+3*h
                        assert sum(z-1 for z in 超.values()) <= 6*(d-2+2*h)
                        计数["按岸和孔分组"] += 1
                        if len(组) == 2*d-3+3*h:
                            计数["取到组数上界"] += 1
                计数["圆周切开与原端归属"] += 1


if __name__ == "__main__":
    围框()
    平面切开()
    for 项, 数 in 计数.items():
        print(f"{项}核对通过 {数:,} 项")
