"""核验局部盒的过密区间、模色禁表和实轴拉回的禁表。"""

from bisect import bisect_left, bisect_right
from collections import Counter
from itertools import product
from math import isqrt


def overfull():
    count = 0
    for q, c, step in product((9, 25, 49, 121), (1, 2, 5), (1, 5, 17)):
        size = c*q*q*step
        vals = [(k*31 % (5*size))-2*size for k in range(3*q)]
        for i, key in enumerate((-size-1, -size, -size+step, 5*step, 2*size-1, 2*size)):
            vals.extend([key]*((i+1)*q))
        vals.sort()
        def mass(a, b):
            return bisect_left(vals, b)-bisect_left(vals, a)
        def ball(x, r):
            return bisect_right(vals, x+r)-bisect_left(vals, x-r)
        for box in range(-3, 4):
            a = size*(box-1)
            b = a+3*size
            total = mass(a, b)
            bins = 3*c*q*q
            short = {0, 1, bins-2, bins-1}
            indices = {(x-a)//step for x in vals if a <= x < b}
            for i in indices-short:
                if isqrt(q)*mass(a+(i-1)*step, a+(i+2)*step) > total:
                    short.add(i)
            assert len(short) <= 4+3*isqrt(q)
            for x in vals:
                if a <= x < b and ball(x, 4*size) < isqrt(q)*ball(x, step):
                    assert (x-a)//step in short
                    count += 1
    return count


def modular():
    # 小例中穷举全部有序两次抽取，再按不被禁表包住作条件化。
    p = 47
    banned = [{(a*i+b) % p for i in (0, 2, 9, 14)} for a in (1, 4, 7, 8)
              for b in range(0, p, 9)]
    result = [(x, y) for x, y in product(range(p), repeat=2)
              if not any(x in t and y in t for t in banned)]
    assert len(result) * 2 >= p*p
    assert max(Counter(z for pair in result for z in set(pair)).values())*p <= 4*len(result)
    for x, y in result:
        for t in banned:
            assert {x, y}-t
    return len(result)


def continuous():
    q = 4096
    checked = 0
    # 取横距在 [16,24] 内的行，周期 q，测试三种斜率和负方向。
    for side, slope, start in product((-1, 1), (2, 5, 7), (-35, 0, 27)):
        x = [start]
        for i in range(q-1):
            x.append(x[-1]+16+(i % 9))
        inside = [side*slope*v+9 for v in x]
        forbidden = [(y, y+3) for y in inside[11::859]]
        excluded = set()
        for a, b in forbidden:
            # 不求近似逆函数，直接逐格检验截出的原像。
            middle = (a-9)//(side*slope)
            for g in range(max(x[0]-64, middle-68), min(x[-1]+65, middle+69)):
                left = side*slope*max(x[0], g-64)+9
                right = side*slope*min(x[-1], g+64)+9
                if max(left, right) >= a and min(left, right) <= b:
                    excluded.add(g % q)
        assert 0 < len(excluded) <= 132*len(forbidden)
        avoid = next(t for t in range(q) if t not in excluded)
        good = []
        for i, v in enumerate(x):
            if min((v-avoid) % q, (avoid-v) % q) <= 64:
                good.append(i)
                assert not any(a <= inside[i] <= b for a, b in forbidden)
        assert max(j-i for i, j in zip([-1]+good, good+[q])) <= q//2
        checked += len(good)
    return checked


if __name__ == "__main__":
    print("局部过密标号的区间覆盖核验通过，项数", overfull())
    print("没有落在同一张禁表中的颜色对核验通过，对数", modular())
    print("水平格与反向拉回的禁表核验通过，选中项数", continuous())
