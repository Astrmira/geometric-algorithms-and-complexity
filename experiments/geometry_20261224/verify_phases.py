"""用无穷周期上的区间贪心独立复核整数阶梯，再以整数球幂核验双区间实现。"""
from itertools import combinations
from fractions import Fraction


def advance(x, offset, cap, length):
    """从第一个还可以作为左端的位置 x，求最早超预算区间的右端之后一位。"""
    if cap == length:
        return x + 4*length
    residue = (x-offset) % length
    if residue+cap >= length:
        x += length-residue
    return x+cap+1


def exact_period(length, offset, a, b):
    used = {}
    x = 0
    while x % length not in used:
        used[x % length] = len(used), x
        x = min(advance(x, 0, a, length), advance(x, offset, b, length))
    first, start = used[x % length]
    assert x > start and (x-start) % length == 0
    return Fraction(len(used)-first, (x-start)//length)


def check_cycles():
    tested = choices = changes = 0
    for s in range(2, 46):
        length = 2*s
        for d in range(s+1):
            best = [Fraction(length)]*(2*length)
            # 先完全枚举两个预算，再求前缀最小值，不使用理论给出的平分法。
            for a in range(length+1):
                for b in range(length+1):
                    if a+b >= len(best)-1:
                        continue
                    cost = exact_period(length, d, a, b)
                    best[a+b] = min(best[a+b], cost)
                    choices += 1
            for j in range(1, len(best)):
                best[j] = min(best[j], best[j-1])
            for h in range(length+1):
                k = min(2*((d+h)//h), (length+h+1)//h) if h >= 2 else None
                predicted = 2 - (Fraction(2, k) if k else 0)
                assert predicted == best[length+h-2], (s, d, h, predicted, best[length+h-2])
                tested += 1
                changes += h >= 1 and best[length+h-2] < best[length+h-3]
    print('已复算周期贪心的预算对数', choices, '逐相位与阈值核对数', tested, '严格跃迁数', changes)


def poly(roots):
    # 以低次项在前的顺序，计算平方范数多项式除以分隔多项式的整数余式。
    divisor = [1]
    for z in roots:
        divisor = [b-z*a for a, b in zip(divisor+[0], [0]+divisor)]
    f = [0, 0, 1, 0, 1, 0, 1]
    while len(f) >= len(divisor):
        c = f[-1]
        for i, coef in enumerate(reversed(divisor), 1):
            f[-i] -= c * coef
        assert f.pop() == 0
    return f


def check_balls(n):
    # 每一段占用两个分隔位置，单段在所有标签左边补一段空区间。
    masks = set()
    checks = 0
    for k in (1, 2):
        for indices in combinations(range(n+1), 2*k):
            intended = sum(1 << i for l, u in zip(indices[::2], indices[1::2])
                           for i in range(l, u))
            roots = ([-5, -3] if k == 1 else []) + [2*i-1 for i in indices]
            constant, *center_twice = poly(roots)
            radius_quad = sum(x*x for x in center_twice)+4*constant
            assert radius_quad > 0
            trace = 0
            for i in range(n):
                power = sum((2*(2*i)**j-x)**2 for j, x in enumerate(center_twice, 1))-radius_quad
                assert abs(power) >= 4
                checks += 1
                if power < 0:
                    trace |= 1 << i
            assert trace == intended
            masks.add(trace)
    assert len(masks) == sum(1 for m in range(1, 1 << n) if (m & ~(m << 1)).bit_count() <= 2)
    print('整数三维矩曲线标签数', n, '不同非空双区间迹数', len(masks), '逐点球幂符号数', checks)


if __name__ == '__main__':
    assert __debug__, '核验需要保留断言'
    check_cycles()
    check_balls(18)
