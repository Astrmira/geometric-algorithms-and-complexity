"""用整数核验截面取整的证书，并抽查覆盖多面体取整轮数证明的两种情形。"""
from itertools import combinations, product
from math import comb

from verify import check_fractional, lines, opt_integer, violations


def section_certificates():
    # 每个截面的点和直线都使用生成器给出的实际编号。
    base = lines(4)
    b = 0x7B8A4A4F4
    residual, witness = opt_integer(base, b)
    assert residual.bit_count() == 9
    for t in range(4):
        q = 1 << t
        ls = lines(4+t)
        index = {e: j for j, e in enumerate(ls)}
        small = {e: j for j, e in enumerate(base)}
        projection = [small.get(tuple(sorted(v % 16 for v in e))) for e in ls]
        bits = [0 if j is None else (b >> j) & 1 for j in projection]
        load = [0] * len(ls)
        count = 0
        for values in product(range(q), repeat=4):
            sec = [0] * 16
            for u in range(1, 16):
                bit = u & -u
                sec[u] = sec[u ^ bit] ^ bit ^ (values[bit.bit_length()-1] << 4)
            for j, line in enumerate(base):
                pos = index[tuple(sorted(sec[v] for v in line))]
                assert projection[pos] == j and bits[pos] == (b >> j) & 1
                load[pos] += 1
            count += 1
        assert count == 16**t
        assert all(w == (0 if j is None else 4**t) for w, j in zip(load, projection))
        # 复制基例的可行赋值，核点赋零，在整图上独立计数违反行。
        lifted = sum(1 << (v-1) for v in range(1, 16*q)
                     if v % 16 and (witness >> (v % 16-1)) & 1)
        rhs = sum(bit << j for j, bit in enumerate(bits))
        exact = violations(ls, rhs, lifted)
        assert 9*count == 4**t*exact
        print(f"{16*q-1} 点，{count} 个截面，每条非退化方程计入 {4**t} 次，取整下界与显式赋值均为 {exact}。")


def box_induction():
    # 采用所有三元子集的覆盖 LP，只核对证明中的可行见证与整数取整，不模拟完整 CG 闭包。
    m, length = 5, 3
    rows = list(combinations(range(m), length))
    assert len(rows) == comb(5, 3)
    total = 0
    for r in range(length-1):
        for c in product(range(-2, 3), repeat=m):
            pos = sum(max(0, a) for a in c)
            neg = sum(min(0, a) for a in c)
            if pos < length:
                v = [int(a <= 0) for a in c]
                assert all(sum(v[i] for i in row) >= 1 for row in rows)
                upper = sum(a*x for a, x in zip(c, v))
            else:
                upper = ((r+1)*pos + length-1)//length + neg
            assert (r+2)*pos + length*neg >= length*upper
            total += 1
    print(f"有正、负、零系数的 {total} 组轮次与方向通过精确核验。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请使用未关闭断言的 Python 运行精确核验。")
    check_fractional()
    section_certificates()
    box_induction()
