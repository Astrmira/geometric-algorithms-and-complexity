"""笔记 933。核验换到另一侧的实际弦、组费求和及路径覆盖假设。"""
from fractions import Fraction
from itertools import product


def ensure(condition, message):
    if not condition:
        raise ArithmeticError(message)


def reflect():
    """同一红侧上的实截面。支撑线是严格凹折线的逐段插值。"""
    prices = {"旧正端":0, "另一侧正端":0, "同号改记整列负端":0, "端点相等":0}
    for h in range(2, 9):
        for a, c in product(range(-2*h, 2), range(-h*h, h*h+1)):
            def diff(j):
                return a*j+c+j*j

            for v in range(1, h):
                if diff(v) >= 0:
                    continue
                for t in range(h+1):
                    if diff(t) <= 0:
                        continue
                    for endpoint in (0, h):
                        if diff(endpoint) == 0:
                            prices["端点相等"] += 1
                            continue
                        if diff(endpoint) < 0:
                            ensure(diff(t)>0 and endpoint != t, "缺少另一真实正线")
                            prices["同号改记整列负端"] += 1
                            continue
                        # g(y) 与端点弦 z=-(v+endpoint)y+v*endpoint 的交。
                        y = Fraction(v*endpoint-c, a+v+endpoint)
                        z = a*y+c
                        j = int(y)
                        ensure(min(v,endpoint)<y<max(v,endpoint), "换端弦未相交")
                        ensure(z == -(v+endpoint)*y+v*endpoint, "接点不在新弦")
                        ensure(-h*y<=z<=-j*j-(2*j+1)*(y-j), "换端后离开闭层")
                        prices["旧正端" if (t-v)*(endpoint-v)>0 else "另一侧正端"] += 1
    ensure(all(prices.values()), "换端分支不完整")
    return prices


def rows(seq, i, y):
    lo = hi = i
    while lo>0 and seq[lo-1][0]<=y<seq[lo-1][1]:
        lo -= 1
    while hi+1<len(seq) and seq[hi+1][0]<=y<seq[hi+1][1]:
        hi += 1
    return lo, hi


def arms(seq, i, v):
    """返回上下两边最便宜的实际回退量。"""
    a, b = seq[i]
    l, r = rows(seq, i, v)
    up = b-max(min(x[1] for x in seq[l:i+1]), min(x[1] for x in seq[i:r+1]))
    l, r = rows(seq, i, v-1)
    down = min(max(x[0] for x in seq[l:i+1]), max(x[0] for x in seq[i:r+1]))-a
    return up, down


def paths():
    candidates = [(0,4),(0,5),(1,4),(1,5),(2,6),(2,4),(0,6),(1,3)]
    tests = both = single = none = 0
    for seq in product(candidates, repeat=4):
        if any(u==v or max(u[0],v[0])>=min(u[1], v[1]) for u,v in zip(seq,seq[1:])):
            continue
        monotone = all(u[0]<=v[0] for u,v in zip(seq,seq[1:]))
        for i, (a,b) in enumerate(seq):
            for v in range(a+1,b):
                up, down = arms(seq, i, v)
                if monotone:
                    ensure(down == 0, "单调下端仍需退回")
                usable = 0
                for direction in (-1,1):
                    for y, other in ((v,b-1),(v-1,a)):
                        j = i
                        while 0<=j<len(seq) and seq[j][0]<=y<seq[j][1]:
                            if not seq[j][0]<=other<seq[j][1]:
                                break
                            j += direction
                        else:
                            usable += 1
                ensure((usable>0)==(min(up,down)==0), "逐列检验与端点式不符")
                tests += 1
                if up == down == 0:
                    both += 1
                elif min(up,down) == 0:
                    single += 1
                else:
                    none += 1
    for h in (4,9,21,45):
        seq = [(j,4*h+min(j,2*h-j)) for j in range(2*h+1)]
        up, down = arms(seq, h, 3*h)
        ensure((up,down)==(h,0), "大突起族与推论不符")
    return tests, both, single, none


def masses():
    """逐项按有理数验证倒数和的离散上界。"""
    total = 0
    for vals in product((1,2,7,19), repeat=6):
        for i in range(len(vals)):
            s = Fraction()
            for lo in range(i+1):
                for hi in range(i,len(vals)):
                    s += Fraction(vals[lo]*vals[hi], sum(vals[lo:hi+1]))
            # 将左右前缀按较大者分组，每项分别支付两侧的质量和。
            ensure(s<=sum(vals)+vals[i], "双端分配求和越界")
            total += 1
    return total


if __name__ == "__main__":
    print("真实截面各分支", reflect())
    print("所测内部线、双侧通行、仅单侧、均受阻", *paths())
    print("两端质量分配算例", masses())
