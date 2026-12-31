"""用反射计数和整数坐标复核窄带格路、中心点簇及外围螺旋。"""
from itertools import product, combinations
from math import comb, isqrt

from periodic import check, events, endpoints
from spiral import spiral, turns
from verify_shortcuts import area, hull, require


def band_count(K, a):
    """差坐标限制在 [a,K-a]。两侧各多放一层吸收边界。"""
    require(1 <= a <= K//2)
    J = K-2*a+2
    lost = J*sum(comb(K, i) for i in range((a-1) % J, K+1, J))
    require(lost % 2 == 0)
    return (1 << (K-1))-lost//2


def direct(K, a):
    n = 0
    for p in range(a+(a % 2), K-a+1, 2):
        A = [0]*(K+1)
        A[p] = 1
        for _ in range(K):
            A = [A[d-1]+A[d+1] if a <= d <= K-a else 0 for d in range(K+1)]
        n += A[K-p]
    return n


def paths(K, a):
    """按横步奇偶校验枚举，记录坐标和依次为 0 到 K-1 的横坐标。"""
    for w in product((0, 1), repeat=K):
        if sum(w) % 2:
            continue
        x = -sum(w)//2
        R = []
        for i, b in enumerate(w):
            d = i-2*x
            if not a <= d <= K-a:
                break
            R.append(x)
            x += b
        else:
            require(x == -R[0])
            yield tuple(R)


def center(K, a, k, r):
    """把每个时刻的横坐标拆成阈值。斜率从零到 m/2 均分为 K 组。"""
    m = 2*k+1
    B = 4*(r+1)
    Q = m*B*K*(K+2)
    base = 16*Q*(m+1)
    P = list(paths(K, a))
    require(len(P) == band_count(K, a))
    vx = [0]*len(P)
    vy = [0]*len(P)
    power = 1
    for i in range(K):
        L = [p[i] for p in P]
        for j in range(min(L)+1, max(L)+1):
            z = i*(Q//K)+j-min(L)
            # 每条外射线的无向归一化角乘 mB 后是整数。选择没有落在其上的格点。
            require(i*Q < z*K < (i+1)*Q and z % (Q//(m*B)))
            for h, x in enumerate(L):
                if x >= j:
                    vx[h] += 2*Q*power
                    vy[h] += m*z*power
            power *= base
    C = list(zip(vx, vy))
    for i, j in combinations(range(len(C)), 2):
        p, q = sorted((i, j), key=lambda h: C[h])
        x, y = C[q][0]-C[p][0], C[q][1]-C[p][1]
        s = (2*y*K)//(m*x)
        require(0 <= s < K and P[p][s] < P[q][s])
    return C


def mixed(K, a, k, r):
    A = center(K, a, k, r)
    B = spiral(k, r)
    R = 1+max(abs(x) for p in A for x in p)
    S = 1+max(abs(x) for p in B for x in p)
    scale = 32*R*R*S
    C = [(x*scale, y*scale) for x, y in B]
    require(turns(C) == r+1)
    for p, q in combinations(A, 2):
        for z in C:
            require(area(p, q, z)*area(p, q, (p[0]+z[0], p[1]+z[1])) > 0)
    for p, q in combinations(C, 2):
        for z in A:
            require(area(p, q, z)*area(p, q, (0, 0)) > 0)
    return A, C


def verify():
    count = 0
    for K in range(2, 41):
        for a in range(1, K//2+1):
            require(band_count(K, a) == direct(K, a))
            if K <= 12:
                require(band_count(K, a) == sum(1 for _ in paths(K, a)))
            count += 1
    print("反射计数与逐步递推相符的参数组", count)
    for K in range(4, 10):
        for a in range(1, K//2):
            A = center(K, a, K, 2)
            s, W = check(A)
            require(s == K and W is not None)
            require(hull(A) <= K)
    print("中心点集的最大凸子集与周期势核验通过")
    # 这里只抽取小例子，故有些外圈比充分条件允许的还大。
    for K, a, k, r in [(6, 2, 2, 1), (7, 2, 3, 1), (8, 3, 3, 2),
                        (9, 3, 4, 2), (10, 4, 5, 2), (11, 4, 5, 1)]:
        A, B = mixed(K, a, k, r)
        L = A+B
        U, C = endpoints(len(L), events(L))
        H = max(U[i][j]+C[i][j] for i, j in combinations(range(len(L)), 2))
        require(H == K)
        print("目标", K, "中心", len(A), "外围", len(B), "最大凸子集", H)
    for K in (100, 400, 1600, 6400, 25600):
        r = isqrt(K)
        D = 2*r
        a = K//2-D
        k = K-D-r-3
        require(2*k+1 >= K and k > r)
        M = r*(2*k+1)+2
        n = band_count(K, a)+M
        print("参数", K, "相对点数", round(n/(1 << (K-1)), 8),
              "多圈平均长度与参数比值下界", round(M/((r+1)*K), 6))


if __name__ == "__main__":
    verify()
