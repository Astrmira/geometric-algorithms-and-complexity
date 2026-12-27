"""核验轮换块的截断盒、前缀预算和三重对数幂次。"""
from fractions import Fraction as Q
from itertools import product
from math import comb

from optimal_gaussian_and_gram_shells import Box, log


def cube():
    count = tests = 0
    for m in range(3, 9):
        for d in range(1, (m + 1)//2):
            words = [x for x in product(range(4), repeat=m)
                     if sum(i >= 2 for i in x) <= d]
            a = 2**m * sum(comb(m, k) for k in range(d+1))
            b = 2**m * sum(comb(m, k) for k in range(d))
            assert len(words) == a
            codes = set()
            table = [set() for _ in range(4)]
            for w in words:
                for i, v in enumerate(w):
                    if v < 2:
                        continue
                    x = [0]*m
                    x[i] = 2
                    f = tuple(u+t for u, t in zip(w, x))
                    assert f not in codes
                    assert [j for j, z in enumerate(f) if z >= 4] == [i]
                    codes.add(f)
                    for j, (r, t) in enumerate(((1, 0), (1, 1), (2, 1), (2, 2))):
                        z = tuple(r*y - t*h for y, h in zip(w, x))
                        table[j].add(z)
                        assert all(y % r == 0 and 0 <= y//r <= 3 for y in z)
                        assert sum(y//r >= 2 for y in z) <= d - j%2
            assert len(codes) == 2**m * sum(k*comb(m, k) for k in range(d+1))
            assert all(len(data) <= size for data, size in zip(table, (a, b, a, b)))
            count += len(codes)
            tests += 1
    print(f"截断盒穷举 {tests} 组、{count} 条记录，主码可逆，普通与平方位置均满足同一对上界。")


def rotate():
    # 取增长根的有理包围。用整数递推检查另一组严格递增的层长。
    tau = Box("1.52137970680456", "1.52137970680457")
    for t, sign in [(tau.l, -1), (tau.h, 1)]:
        assert sign*(t**3 - t - 2) > 0
    c = Q("0.22")
    first = c*(1-1/(tau*tau*tau))
    before = c*(1/tau+1/tau.square())
    final = Box("0.81", "0.83")/3-c/tau.square()
    assert Q("0.15") < first.l <= first.h < Q("0.16")
    assert Q("0.23") < before.l <= before.h < Q("0.25")
    assert Q("0.17") < final.l <= final.h < Q("0.185")
    assert Q("0.81") >= 3*(c+Q("0.05"))
    beta = Box("1.94007526274942999305", "1.94007526274942999306")
    l = beta/3
    r = 1-l
    a = -log(r)
    theta = log(l/r)
    entropy = -l*log(l) - r*log(r)
    delta = Q(13, 12)-theta/(3*log(tau))
    power = 1 + beta*delta + a/log(tau)
    alternative = 1 + beta*13/12 + entropy/log(tau)
    assert max(power.l, alternative.l) <= min(power.h, alternative.h)
    assert Q("0.6031") < delta.l <= delta.h < Q("0.6032")
    assert Q("4.64951577") < power.l <= power.h < Q("4.64951578")
    seq = [8, 12, 18]
    while len(seq) < 240:
        seq.append(seq[-2]+2*seq[-3])
    for start in range(3):
        sums = [0]*3
        budget = 0
        for j, length in enumerate(seq):
            i = (start+j)%3
            sums[i] += length + 1
            assert sums[i] == max(sums)
            new = sum(sums)-max(sums)
            assert 0 <= new-budget <= (seq[j-1]+1 if j else 0)
            assert all(new <= sum(sums)-v for v in sums)
            if j >= 5:
                # 纯递推部分相消，额外的单位层长产生线性余量。
                assert abs(3*(budget-length-1)-2*(j+1)) <= 100
            budget = new
    print("三种轮换起点各检查 240 层。平移损失在 0.6031 与 0.6032 之间。")
    print("两种费用公式的有理区间相交，三重对数幂次在 4.64951577 与 4.64951578 之间。")


if __name__ == "__main__":
    cube()
    rotate()
