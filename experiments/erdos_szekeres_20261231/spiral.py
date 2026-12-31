"""以整数坐标核验多圈平均长度和最大凸子集的渐近二倍差。"""
from fractions import Fraction
from itertools import combinations

from periodic import endpoints, events, potentials
from verify_shortcuts import area, hull, require


def spiral(k, r):
    """每圈用 2k+1 个方向，最后多走两个位置以便闭合。"""
    require(1 <= r < k)
    m = 2*k+1
    B = 4*(r+1)
    T = 8*B*(k+1)
    W = []
    mult = 1
    for i in range(r*m+2):
        a, j = divmod(i, m)
        if j <= k:
            p = B, B*j+a
        else:
            p = -B, -(B*(j-k-1)+B//2+a)
        W.append((p[0]*mult, p[1]*mult))
        mult *= T
    return W


def test_order(P, k):
    m = 2*k+1
    for p, q, r in combinations(range(len(P)), 3):
        sign = 1 if (r-q) % m <= k else -1
        require(sign*area(P[p], P[q], P[r]) > 0)


def turns(P):
    # 严格左转时，相邻两步横向分量的符号每改变两次恰好绕一圈。
    require(all(area(P[i-2], P[i-1], P[i]) > 0 for i in range(len(P))))
    W = [a[0] < b[0] for a, b in zip(P, P[1:]+P[:1])]
    T = sum(u != v for u, v in zip(W, W[1:]+W[:1]))
    require(T % 2 == 0)
    return T//2


def polygon(k, r):
    m = 2*k+1
    return [0]+[j*m+1 for j in range(r)]+[(r-1)*m+j for j in range(2, k+2)]


def verify():
    count = 0
    for k in range(2, 9):
        for r in range(1, k):
            P = spiral(k, r)
            test_order(P, k)
            require(turns(P) == r+1)
            n = len(P)
            R = polygon(k, r)
            require(hull(P[j] for j in R) == len(R) == k+r+1)
            U, C = endpoints(n, events(P))
            K = max(U[i][j]+C[i][j] for i, j in combinations(range(n), 2))
            require(K == k+r+1)
            # 若整数周期严格小于见证闭路的平均值，则差分约束不可行。
            require(potentials(U, C, (n-1)//(r+1)) is None)
            count += 1
    print("定向、圈数、最大凸子集与整数势的参数组", count)
    for r in (2, 4, 10, 30, 100, 1000):
        k = r*r
        n = r*(2*k+1)+2
        K = k+r+1
        L = Fraction(n, r+1)
        print("参数", k, r, "点数", n, "最大凸子集", K,
              "平均长度下界", L, "比值下界", round(float(L/K), 6))


if __name__ == "__main__":
    verify()
