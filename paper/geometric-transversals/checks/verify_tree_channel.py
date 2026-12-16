"""独立重算 1.493 的三道证书。输入仅为固定的整数分数和切点。"""
from fractions import Fraction as F
from functools import cache
from gzip import decompress
from hashlib import sha256
from itertools import combinations_with_replacement, product
import json
from math import comb, factorial, isqrt, prod
from pathlib import Path

try:
    from gmpy2 import mpz as integer
except ImportError:
    integer = int

P = F(13, 25)
Q = 1 - P
TAU = Q / P
DENSITY = F(1493, 1000)
SEED = F(801, 1250)
RATE = 3 * DENSITY
SCALE = 10**50
WIDTH = 48
LIMIT = 25
COST = F(10**8, SCALE)
TYPES = (F(0), F(432, 625), F(36, 625), F(157, 625))
WEIGHTS = tuple(1-(-TAU)**j for j in range(4))


def require(test, message):
    if not test:
        raise ValueError(message)


def factor(U):
    # 从联合质量先还原后验均值，再按无序子报告对计算两条条件行。
    masses = [F(Q*a+P*b, SCALE) for a, b in zip(*U)]
    post = [F(v, SCALE)/m-1 for m, v in zip(masses, U[1], strict=True)]
    out = [[], []]
    for i, j in combinations_with_replacement(range(len(post)), 2):
        weight = (2-(i == j))*masses[i]*masses[j]
        for row, r in zip(out, (-1, TAU), strict=True):
            row.append(weight*(1+r*post[i]*post[j]))
    require(all(sum(row) == 1 and min(row) >= 0 for row in out), "因子质量不守恒")
    return out


def packed(coeffs):
    require(sum(coeffs) <= SCALE and min(coeffs) >= 0, "卷积输入越界")
    raw = b"".join(int(x).to_bytes(WIDTH, "little") for x in coeffs)
    return integer(int.from_bytes(raw, "little"))


def poisson_lower():
    value = sum(RATE**i/factorial(i) for i in range(111))
    extra = RATE**111/factorial(111)/(1-RATE/112)
    require(extra*SCALE < value, "泊松常数尾项过大")
    return [RATE**i/factorial(i)/(value+extra) for i in range(LIMIT+1)]


def transform(U, scores, cuts, mixing):
    # 总分的下标从 25 倍的非正最小值起算。溢出和取整余量都进入第一项。
    require(max(map(abs, scores)) <= 512 and SCALE**2 < 256**WIDTH, "整数槽宽不足")
    left, right = min(0, *scores), max(0, *scores)
    width = right-left
    result = []
    for source in factor(U):
        require(len(source) == len(scores) <= 820, "报告对数目不一致")
        step = [0]*(width+1)
        for mass, z in zip(source, scores, strict=True):
            step[z-left] += int(mass*SCALE)
        seq, mul = [SCALE], packed(step)
        row = [0]*(LIMIT*width+1)
        for n, prob in enumerate(mixing):
            start = -(LIMIT-n)*left
            for j, x in enumerate(seq):
                row[start+j] += (x*prob.numerator)//prob.denominator
            if n != LIMIT:
                raw = (packed(seq)*mul).to_bytes(WIDTH*(len(seq)+width), "little")
                seq = [int.from_bytes(raw[i:i+WIDTH], "little")//SCALE
                       for i in range(0, len(raw), WIDTH)]
        require(sum(row) <= SCALE, "取整后的概率质量超界")
        row[0] += SCALE-sum(row)
        if cuts is not None:
            indices = [0]+[z-LIMIT*left for z in cuts]+[len(row)]
            require(all(a < b for a, b in zip(indices, indices[1:])), "切点表不递增")
            row = [sum(row[a:b]) for a, b in zip(indices, indices[1:])]
            require(len(row) == 40 and min(row) > 0, "报告档不完整")
        result.append(row)
    return result


def comparison(first, second):
    # 对源后验分布的每个必要断点直接计算两边截断一阶矩。
    def law(U):
        return [(13*b, 12*a+13*b) for a, b in zip(*U) if a or b]
    source = sorted(law(first), key=lambda x: F(*x))
    target = law(second)
    lo = min(F(*t) for t in target)
    hi = max(F(*t) for t in target)
    knots = sorted({lo, hi} | {F(*s) for s in source if lo <= F(*s) <= hi})
    gap = F(1)
    a, b = 13*SCALE, 25*SCALE
    current = 0
    for t in knots:
        r, d = t.numerator, t.denominator
        while current < len(source) and source[current][0]*d <= source[current][1]*r:
            x, y = source[current]
            a, b = a-x, b-y
            current += 1
        gap = min(gap, F(a*d-b*r-sum(max(0, x*d-y*r) for x, y in target), 25*SCALE*d))
    return gap


def sqrt_above(x, step=10**12):
    return F(1+isqrt(int(step**2*x)), step)


def check_tree():
    buf = decompress(Path(__file__).with_name("tree1493.json.gz").read_bytes())
    require(sha256(buf).hexdigest() == "8fb28fa8343aea887bafe595ee5ef644c87179bbda26a7b37324b47e7c101478",
            "整数提议表指纹不符")
    schedule, last = json.loads(buf)
    require(len(schedule) == 29, "层数不符")
    table = [[int(SCALE*(1-u)), int(SCALE*u)] for u in (P*(1-SEED), P+Q*SEED)]
    error = 0
    weights = poisson_lower()
    # 一次更新里，因子行、卷积行、泊松混合和指数尾项按最坏情形累加。
    require(25*(820+25601)+26*25601+2 < COST*SCALE, "舍入余量不足")
    for scores, cuts in schedule:
        table = transform(table, scores, cuts, weights)
        error = 2*RATE*error+COST
    terminal = [[(999*v+SCALE//40)//1000 for v in row[:-1]] for row in table]
    for row in terminal:
        row.append(SCALE-sum(row))
        require(min(row) > 0, "终端报告质量为负")
    raw = json.dumps(terminal, separators=(",", ":")).encode()
    require(sha256(raw).hexdigest() == "b63f0f1fa353ac6e6d2d1da185164e94ac437f5fc75841ccb33e6ee30b3d85f4",
            "终端报告行指纹不符")
    reach = comparison(table, terminal)
    stable = comparison(transform(terminal, last, None, weights), terminal)
    require(reach > F(120, 10**7) > 2*error and error < F(517, 10**18), "到达余量不足")
    require(stable > F(102, 10**7) > 2*COST, "不变余量不足")
    affinity = sum(sqrt_above(x*y) for x, y in zip(*factor(terminal)))
    require(affinity < F(53, 100), "因子亲和度不足以收缩")
    root = sqrt_above((1+TAU)*(1+TAU**3))
    v = 1-TAU**2
    factor_bound = sqrt_above(P*Q)*(Q*(1+TAU)+P*(root-v)**2/(root+v))
    require(factor_bound < F(839, 1000), "因子常数未通过")
    partial = sum((F(47, 100)*RATE)**j/factorial(j) for j in range(30))
    require(2*F(839, 1000)*RATE/partial < F(19, 20), "总收缩常数未通过")
    print("树信道的 29 层、到达与不变比较、终端分布指纹和收缩余量均已独立核对。")

def down(x, unit=10**18):
    return F(x*unit//1, unit)


def up(x, unit=10**18):
    return -down(-x, unit)


@cache
def log_limits(x):
    # 在二进有理网格上包住输入，用区间两端的正项级数，不依赖浮点数。
    def base(y):
        a = (y-1)/(y+1)
        s = 2*sum(a**(2*k+1)/(2*k+1) for k in range(16))
        return s, s+2*a**33/(33*(1-a*a))
    def bounds(y):
        require(y > 0, "对数参数非正")
        k = y.numerator.bit_length()-y.denominator.bit_length()
        y /= F(2)**k
        if y < 1:
            y *= 2
            k -= 1
        lb, ub = base(y)
        a, b = base(F(2))
        return lb+min(k*a, k*b), ub+max(k*a, k*b)
    return down(bounds(down(x, 2**100))[0], 2**90), up(bounds(up(x, 2**100))[1], 2**90)


def occupancy():
    # 真实奇、偶两桶各分两个真实标签。每一桶的截距按顶点付一次。
    ratios = list(map(F, ("1.843572", "2.000308", "1.989910", "1.991239")))
    const = list(map(F, (".473629", ".453894", ".218301", ".160154")))
    anchors = list(map(F, ("7.937695", "4.305655", "4.153750", "8.308862",
                           ".181019", ".363922", ".661283", ".331556")))
    scales = list(map(F, ("1.702064", "1.564933", "1.663132", "1.846501",
                          "1.194472", "1.211800", "1.193409", "1.164846")))
    def tail(x, n):
        return x**n/factorial(n)/(1-x/(n+1))
    slopes, intercepts, phi = {}, [0]*4, 0
    for idx, (x, s) in enumerate(zip(anchors, scales, strict=True)):
        group = idx % 4
        bucket = idx//4
        a = group//2
        r, c = ratios[idx//2], const[idx//2]
        values = [1/(1+c*r**i) for i in range(51)]
        A, B = [sum(x**i*values[i+shift]/factorial(i) for i in range(50)) for shift in (0, 1)]
        err = tail(x, 50)
        b = down(1+log_limits(s)[0]-s*(B+err)/A, 10**12)
        require(0 < b < 1, "补偿斜率出界")
        slopes[bucket, group] = b
        intercepts[group] += down(x*B/(A+err)-log_limits(A+err)[1], 10**12)
        if group % 2:
            continue
        mass = (Q, P)[a]
        lam = DENSITY*sum(TYPES[j]*((3-j, j)[a]) for j in (1, 2, 3) if (j % 2) != bucket)/mass
        G = sum(lam**i*log_limits(1+c*r**i)[1]/factorial(i) for i in range(40))
        G += log_limits(1+c)[1]*tail(lam, 40)+log_limits(r)[1]*lam*tail(lam, 39)
        phi -= mass*G/sum(lam**i/factorial(i) for i in range(70))
    return slopes, intercepts, down(phi)


def check_fit():
    slopes, intercepts, phi = occupancy()
    H = -P*log_limits(P)[0]-Q*log_limits(Q)[0]
    require(DENSITY*sum(TYPES[j]*log_limits(WEIGHTS[j])[0] for j in (1, 2, 3)) > H,
            "负相关区间条件未通过")

    def joint(r):
        return (Q*(Q+P*r), Q*P*(1-r), Q*P*(1-r), P*(P+Q*r))

    @cache
    def penalty(phase):
        return up(F(1)/sum(F(phase)**k/factorial(k) for k in range(25)), 10**13)

    # 三个真实条件行都直接枚举三位候选串。每个伯努利参数是重叠度的仿射函数。
    def bernstein(lo, hi, tilt, weighted):
        cost = 0
        for j in (1, 2, 3):
            maxima = []
            for k in range(4):
                coeffs = []
                for mask in product((0, 1), repeat=3):
                    if sum(mask) != k:
                        continue
                    # 分别计算同次数下所有极化取值后平均，不能任选一次排列。
                    total = 0
                    for candidate in product((0, 1), repeat=3):
                        groups = [2*(i < j)+candidate[i] for i in range(3)]
                        phase = sum(slopes[1-j%2, g] for g in groups) if weighted else 0
                        val = tilt[sum(candidate)]*penalty(phase)
                        for i, bit in enumerate(candidate):
                            r = (lo, hi)[mask[i]]
                            high = P+(int(i < j)-P)*r
                            val *= high if bit else 1-high
                        total += val
                    coeffs.append(total)
                maxima.append(sum(coeffs)/comb(3, k))
            cost += TYPES[j]*(log_limits(tilt[j])[0]-log_limits(max(maxima))[1])
        return cost

    queue = [(F(0), SEED, 0)]
    accepted = []
    while queue:
        lo, hi, depth = queue.pop()
        mid = (lo+hi)/2
        info = sum(a*log_limits(a/b)[0] for a, b in zip(joint(lo), joint(0), strict=True))
        mov = [0]+[k*f/(1+mid**3*(f-1)) for k, f in
                   zip((F(127, 125), F(973, 1000), 1), WEIGHTS[1:], strict=True)]
        anchor = [0, F("1.045687"), F(".116180"), F(1)]
        extra = phi+min(sum(x*y for x, y in zip(joint(r), intercepts, strict=True)) for r in (lo, hi))
        margin = info-H+DENSITY*bernstein(lo, hi, mov, False)
        if margin <= 0:
            margin = info-H+extra+DENSITY*max(bernstein(lo, hi, s, True) for s in (mov, anchor))
        if margin > 0:
            accepted.append((depth, margin))
        else:
            require(depth < 20, "重叠区间无法认证")
            queue.extend(((lo, mid, depth+1), (mid, hi, depth+1)))
    require(len(accepted) == 37 and max(d for d, _ in accepted) == 13 and
            min(m for _, m in accepted) > F(50633, 10**10), "拟合证书与正文不符")
    print("重叠度 0 至 0.6408 的 37 个区间通过，极化系数和截距均为有理数外包。")


if __name__ == "__main__":
    check_fit()
    check_tree()
