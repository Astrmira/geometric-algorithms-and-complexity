"""第 1594 至 1596、1599 篇的带权表、分块及主幂有限核验。"""

from fractions import Fraction as Q
from itertools import combinations, product


def subsets(v):
    return [s for s in range(1 << v)]


def cost(rows, weights, ratio):
    """枚举删点集，返回最小代价和达到它的全部候选中的一个。"""
    n = len(weights)
    total = sum(weights)
    scaled = [ratio*sum(w for i, w in enumerate(weights) if z >> i & 1)
              for z in subsets(n)]
    price = []
    for z in subsets(n):
        remain = (1 << n)-1-z
        terms = [scaled[edge & remain] for edge in rows]
        price.append(total*z.bit_count()+sum(t for t in terms if t >= total))
    best = min(price)
    return Q(best, total), price.index(best)


def incidences(rows, n):
    """直接枚举各阶行列限制所得最大关联数。"""
    result = [0]
    for m in range(1, n+1):
        result.append(max(
            sum((edge & mask).bit_count() for edge in group)
            for group in combinations(rows, m)
            for mask in subsets(n) if mask.bit_count() == m
        ))
    return result


def weighted_tests():
    n = 3
    runs, forward, reverse, intervals = (0,)*4
    for rows in product(subsets(n), repeat=n):
        counts = incidences(rows, n)
        for weights in ((1, 1, 1), (1, 2, 4), (0, 3, 5)):
            total = sum(weights)
            for ratio in range(1, 9):
                h, _ = cost(rows, weights, ratio)
                runs += 1
                for m in range(1, n+1):
                    if ratio*counts[m] < m*m:
                        assert h <= m+Q(ratio*counts[m], m) < 2*m
                        forward += 1
                    if weights == (1,)*n and h <= m:
                        assert Q(counts[n], n) <= Q(counts[m], m)+Q(n+m, ratio)
                        reverse += 1
                # 把三个标号放在数轴上，枚举全部重子表和精确刺穿数。
                blocks = set()
                for edge in rows:
                    for mask in subsets(n):
                        if mask & edge != mask:
                            continue
                        seq = [i for i in range(n) if mask >> i & 1]
                        if ratio*sum(weights[i] for i in seq) >= total:
                            blocks.add(sum(1 << i for i in range(min(seq), max(seq)+1)))
                exact = min(mask.bit_count() for mask in subsets(n)
                            if all(mask & test for test in blocks))
                charge = Q(0)
                deleted = 0
                for j in range(ratio.bit_length()):
                    step, chosen = cost(rows, weights, Q(ratio, 1 << j))
                    charge += (1 << j)*step
                    deleted |= chosen
                assert exact <= 3*charge
                for edge in rows:
                    labels = [i for i in range(n) if (edge & ~deleted) >> i & 1]
                    t = Q(ratio*sum(weights[i] for i in labels), total)
                    if t >= 1:
                        j = t.numerator.bit_length()-t.denominator.bit_length()
                        if (1 << j) > t:
                            j -= 1
                        assert (1 << j) <= t < (2 << j)
                        assert cost(rows, weights, Q(ratio, 1 << j))[0] >= 1
                        intervals += 1
    return runs, forward, reverse, intervals


def blocks():
    """单行超重原子也允许存在，只删各块最后一项。"""
    count = 0
    for weights in product((0, 1, 2, 4, 7), repeat=6):
        for threshold in range(1, 8):
            size = mass = 0
            deleted = set()
            for i, w in enumerate(weights):
                mass += w
                if mass >= threshold:
                    size += 1
                    deleted.add(i)
                    mass = 0
            left = sum(w for i, w in enumerate(weights) if i not in deleted)
            assert left < (size+1)*threshold
            assert size*threshold + (left if left >= threshold else 0) <= 3*size*threshold
            count += 1
    return count


def powers():
    """核对非等量估计、圆、单位距离和任意次数曲线的指数换算。"""
    checked = 0
    for d in range(2, 34):
        for a in range(1, d):
            for b in range(1, d):
                if a+b <= d:
                    continue
                left, right = Q(a, d), Q(b, d)
                p = 1/(2-left-right)
                q = 1/(1-right)
                assert q > p > 1
                assert (1+p*(left-1))*q == p
                assert p*(left+right) == 2*p-1
                checked += 1
    for degree in range(1, 301):
        s = (degree+1)*(degree+2)//2-1
        alpha = Q(7*s-6, 5*s-4)
        assert 1/(2-alpha) == Q(5*s-4, 3*s-2) < Q(5, 3)
        assert alpha >= Q(4, 3)
    assert 1/(2-Q(61, 45)) == Q(45, 29)
    assert 1/(2-Q(1014114, 1000000)) > Q(1014316, 1000000)
    return checked


if __name__ == "__main__":
    print("三阶带权表、正向界、反向界与删点后分档", *weighted_tests())
    print("单行去掉末项后的剩余质量", blocks())
    print("两侧不同指数、曲线和单位距离换算", powers())
